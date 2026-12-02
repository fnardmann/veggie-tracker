#!/usr/bin/env python3
"""Check the catalogue and its USDA records against the original data.

Usage: python scripts/verify-nutrition.py SR_Legacy.zip [Foundation_Foods.zip]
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
    sourced = [f for f in catalog if f.get('nutritionSource', {}).get('dataset', '').startswith('USDA FoodData Central · SR Legacy')]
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
            errors.append(f"{food['name']}: no documented source")
            continue
        if not any(k in food['nutrition'] for k in NUTRIENT_IDS):
            errors.append(f"{food['name']}: no sourced nutrients")
        if not source.get('description') or not (source.get('fdcId') or source.get('url')):
            errors.append(f"{food['name']}: incomplete provenance")
        if food not in sourced:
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

    if len(sys.argv) > 2:
        with zipfile.ZipFile(sys.argv[2]) as archive:
            name = next(n for n in archive.namelist() if n.endswith('.json'))
            foundation = {f['fdcId']: f for f in json.loads(archive.read(name))['FoundationFoods']}
        for food in catalog:
            source = food['nutritionSource']
            if 'Foundation' not in source['dataset']:
                continue
            original = foundation.get(source['fdcId'])
            if not original or original['description'] != source['description']:
                errors.append(f"{food['name']}: Foundation record mismatch")
                continue
            amounts = {str(n['nutrient']['id']): n['amount'] for n in original['foodNutrients'] if n.get('amount') is not None}
            for key, nutrient_id in NUTRIENT_IDS.items():
                expected = amounts.get(nutrient_id)
                actual = food['nutrition'].get(key)
                if (expected is None) != (actual is None) or (expected is not None and abs(expected - actual) > 1e-8):
                    errors.append(f"{food['name']}: {key} {actual} != Foundation {expected}")

    print(f'{len(catalog)} entries with sources; {len(sourced)} USDA SR Legacy entries')
    if errors:
        print('\n'.join(errors[:30]), file=sys.stderr)
        raise SystemExit(f'{len(errors)} mismatches')
    print('All provenance records are present; USDA nutrient values and descriptions match the dataset(s).')


if __name__ == '__main__':
    if len(sys.argv) not in (2, 3):
        raise SystemExit(__doc__)
    main(sys.argv[1])
