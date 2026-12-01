#!/usr/bin/env python3
"""Independent portfolio source-data checks. Python standard library only.

Usage: python scripts/validate_portfolio.py
Does not open Power BI Desktop, alter data, or assert causal relationships.
"""
from __future__ import annotations

import csv
import json
import re
import sys
import zipfile
from collections import Counter
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
CHECKS: list[str] = []


def check(name: str, value, expected) -> None:
    if value != expected:
        raise AssertionError(f'{name}: observed {value!r}, expected {expected!r}')
    CHECKS.append(f'PASS {name}: {value}')


def read_csv(path: str) -> list[dict[str, str]]:
    with (ROOT / path).open(encoding='utf-8-sig', newline='') as fh:
        return list(csv.DictReader(fh))


def money(rows, column: str) -> Decimal:
    return sum((Decimal(row[column] or '0') for row in rows), Decimal(0)).quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)


def financial_sample(path: Path) -> list[dict[str, str]]:
    """Read the first Excel sheet's stored values without external packages."""
    ns = {'x': 'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
    with zipfile.ZipFile(path) as book:
        string_xml = ET.fromstring(book.read('xl/sharedStrings.xml'))
        strings = [''.join(t.text or '' for t in si.findall('.//x:t', ns))
                   for si in string_xml.findall('x:si', ns)]
        sheet = ET.fromstring(book.read('xl/worksheets/sheet1.xml'))
        rows = []
        for row in sheet.findall('.//x:sheetData/x:row', ns):
            fields = {}
            for cell in row.findall('x:c', ns):
                col = re.match(r'[A-Z]+', cell.attrib.get('r', '')).group()
                raw = cell.find('x:v', ns)
                val = raw.text if raw is not None and raw.text is not None else ''
                if cell.attrib.get('t') == 's':
                    val = strings[int(val)]
                fields[col] = val
            rows.append(fields)
    names = rows[0]
    return [{names.get(col, col).strip(): value for col, value in row.items()}
            for row in rows[1:] if row.get('A')]


def verify_marketing() -> None:
    rows = read_csv('01-bank-marketing/data/term-deposit-marketing-2020.csv')
    check('Marketing contact records', len(rows), 40000)
    subs = [r for r in rows if r['y'] == 'yes']
    check('Marketing subscriptions', len(subs), 2896)
    unknown = [r for r in rows if r['contact'] == 'unknown']
    check('Marketing unknown-channel count', len(unknown), 12765)
    check('Unknown channel records in May or June',
          sum(r['month'] in {'may', 'jun'} for r in unknown), 12443)
    cells = [r for r in rows if r['contact'] == 'cellular']
    check('Cellular contact records', len(cells), 24914)
    check('Cellular subscriptions', sum(r['y'] == 'yes' for r in cells), 2233)
    check('Conversion numerator and denominator', (len(subs), len(rows)), (2896, 40000))
    may = [r for r in rows if r['month'] == 'may']
    check('May contacts', len(may), 13532)
    check('May subscriptions', sum(r['y'] == 'yes' for r in may), 791)
    age60 = [r for r in rows if int(r['age']) >= 60]
    check('Age 60+ group size', len(age60), 727)
    check('Age 60+ subscriptions', sum(r['y'] == 'yes' for r in age60), 131)
    check('No whole-record exact duplicates', len({tuple(r.values()) for r in rows}), 40000)


def verify_insurance() -> None:
    c = read_csv('02-insurance-claims/data/fact_claims.csv')
    p = read_csv('02-insurance-claims/data/dim_policy.csv')
    check('Insurance claim rows', len(c), 1543)
    check('Insurance policy rows', len(p), 751)
    pids = {r['policy_id'] for r in p}
    check('Policy foreign-key coverage', {r['policy_id'] for r in c} - pids, set())
    states = Counter(r['claim_status'].upper() for r in c)
    for status, count in {'SUBMITTED': 157, 'ASSESSED': 151, 'APPROVED': 410,
                          'PAID': 672, 'REJECTED': 153}.items():
        check(f'Claims status {status}', states[status], count)
    resolved = states['APPROVED'] + states['PAID'] + states['REJECTED']
    check('Resolved claims', resolved, 1235)
    check('Approved or paid', states['APPROVED'] + states['PAID'], 1082)
    check('Claimed source units', money(c, 'claim_amount'), Decimal('14181826.26'))
    check('Approved source units', money(c, 'approved_amount'), Decimal('8140155.11'))
    check('Paid source units', money(c, 'paid_amount'), Decimal('5175733.36'))


def verify_sales() -> None:
    rows = financial_sample(ROOT / '03-sales-profitability/data/Financial Sample.xlsx')
    check('Sales sample rows', len(rows), 700)
    check('Sales total USD', money(rows, 'Sales'), Decimal('118726350.26'))
    check('Profit total USD', money(rows, 'Profit'), Decimal('16893702.26'))
    enterprise = [r for r in rows if r['Segment'] == 'Enterprise']
    check('Enterprise observations', len(enterprise), 100)
    check('Enterprise profit', money(enterprise, 'Profit'), Decimal('-614545.63'))
    check('Enterprise negative-profit observations',
          sum(Decimal(r['Profit']) < 0 for r in enterprise), 58)
    check('Negative-profit observations outside Enterprise',
          sum(Decimal(r['Profit']) < 0 and r['Segment'] != 'Enterprise' for r in rows), 0)
    govt = [r for r in rows if r['Segment'] == 'Government']
    check('Government profit USD', money(govt, 'Profit'), Decimal('11388173.17'))


def verify_artifacts() -> None:
    jobs = [('01-bank-marketing', 'MarketingContacts', 4, 8),
            ('02-insurance-claims', 'Insurance_Pets', 2, 4),
            ('03-sales-profitability', 'Sales_Profitability', 2, 4)]
    for folder, stem, pages_expected, images_expected in jobs:
        base = ROOT / folder
        check(f'{stem}: PBIP present', (base / (stem + '.pbip')).exists(), True)
        check(f'{stem}: model present', (base / (stem + '.SemanticModel/definition/model.tmdl')).exists(), True)
        check(f'{stem}: report present', (base / (stem + '.Report/definition/report.json')).exists(), True)
        check(f'{stem}: dashboard page count',
              len(list((base / (stem + '.Report/definition/pages')).glob('*/page.json'))), pages_expected)
        check(f'{stem}: screenshot count', len(list((base / 'screenshots').glob('*.png'))), images_expected)
        reports = list((base / 'reports').glob('*.pdf'))
        check(f'{stem}: one PDF', len(reports), 1)
        check(f'{stem}: valid PDF signature', reports[0].read_bytes()[:5], b'%PDF-')
    check('HTML browser set files',
          all((ROOT / 'web' / (name + '.html')).is_file()
              for name in ['index', 'marketing', 'insurance', 'sales']), True)
    check('Browser JS exists', (ROOT / 'web/app.js').is_file(), True)
    browser_path = ROOT / 'web/data/sales.json'
    check('Browser sales JSON exists', browser_path.is_file(), True)
    browser_rows = json.loads(browser_path.read_text(encoding='utf-8'))
    check('Browser sales source row count', len(browser_rows), 700)
    check('Browser sales source total',
          sum((Decimal(str(r['sales'])) for r in browser_rows), Decimal(0)).quantize(Decimal('0.01')),
          Decimal('118726350.26'))
    check('Browser profit source total',
          sum((Decimal(str(r['profit'])) for r in browser_rows), Decimal(0)).quantize(Decimal('0.01')),
          Decimal('16893702.26'))


def verify_markdown_links() -> None:
    missing = []
    for doc in ROOT.rglob('*.md'):
        text = doc.read_text(encoding='utf-8-sig')
        for m in re.finditer(r'(?<!!)\[[^\]]+\]\(([^)]+)\)', text):
            raw = m.group(1).split('#', 1)[0].replace('%20', ' ')
            if not raw or raw.startswith(('https:', 'http:', 'mailto:', '#')):
                continue
            if not (doc.parent / raw).resolve().exists():
                missing.append(f'{doc.relative_to(ROOT)} -> {raw}')
    check('Missing local Markdown links', missing, [])


def main() -> int:
    for fn in [verify_marketing, verify_insurance, verify_sales,
               verify_artifacts, verify_markdown_links]:
        print(f'\n## {fn.__name__}')
        fn()
    print('\nAll', len(CHECKS), 'data and artifact checks passed.')
    for line in CHECKS:
        print(line)
    return 0


if __name__ == '__main__':
    try:
        sys.exit(main())
    except Exception as exc:
        print('FAIL:', exc, file=sys.stderr)
        sys.exit(1)
