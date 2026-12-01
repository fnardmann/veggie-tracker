#!/usr/bin/env python3
"""Check every sourced catalogue value against USDA SR Legacy's April 2018 CSV ZIP.

Usage: python scripts/verify-nutrition.py FoodData_Central_sr_legacy_food_csv_2018-04.zip
"""

import csv
import io
import json
import sys
import zipfile
from pathlib import Path

NUTRIENT_IDS = {
    'fibre': '1079', 'vita': '1106', 'b1': '1165', 'b2': '1166',
    'b3': '1167', 'b4': '1180', 'b5': '1170', 'b6': '1175',
    'b7': '1176', 'b9': '1177', 'vitc': '1162', 'vitd': '1114',
    'vite': '1109', 'vitk': '1185', 'iron': '1089', 'calcium': '1087',
    'magnesium': '1090', 'potassium': '1092', 'zinc': '1095',
    'selenium': '1103', 'b12': '1178',
}


def main(path):
    text = (Path(__file__).resolve().parents[1] / 'food-catalog.js').read_text()
    catalog = json.loads(text.split('const FOOD_CATALOG = ', 1)[1].rsplit(';', 1)[0])
    sourced = [f for f in catalog if f.get('nutritionSource')]
    source_ids = {str(f['nutritionSource']['fdcId']) for f in sourced}
    with zipfile.ZipFile(path) as archive:
        def rows(filename):
            name = next(n for n in archive.namelist() if n.endswith('/' + filename))
            return csv.DictReader(io.TextIOWrapper(archive.open(name), encoding='utf-8-sig'))

        descriptions = {r['fdc_id']: r['description'] for r in rows('food.csv') if r['fdc_id'] in source_ids}
        amounts = {}
        for r in rows('food_nutrient.csv'):
            if r['fdc_id'] in source_ids and r['nutrient_id'] in NUTRIENT_IDS.values():
                amounts[(r['fdc_id'], r['nutrient_id'])] = float(r['amount'])

    errors = []
    for food in catalog:
        source = food.get('nutritionSource')
        if not source:
            continue
        fid = str(source['fdcId'])
        if source['description'] != descriptions.get(fid):
            errors.append(f"{food['name']}: source description differs for FDC {fid}")
        for key, nutrient_id in NUTRIENT_IDS.items():
            expected = amounts.get((fid, nutrient_id))
            actual = food['nutrition'].get(key)
            if (expected is None) != (actual is None) or (
                expected is not None and abs(expected - actual) > 1e-8
            ):
                errors.append(f"{food['name']}: {key} {actual} != USDA {expected}")

    print(f'{len(sourced)} USDA sourced entries; {len(catalog) - len(sourced)} legacy entries')
    if errors:
        print('\n'.join(errors[:30]), file=sys.stderr)
        raise SystemExit(f'{len(errors)} mismatches')
    print('Every sourced nutrient value and source description matches the dataset.')


if __name__ == '__main__':
    if len(sys.argv) != 2:
        raise SystemExit(__doc__)
    main(sys.argv[1])
