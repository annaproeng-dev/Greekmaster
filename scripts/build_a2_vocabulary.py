# -*- coding: utf-8 -*-
"""Rebuild explicit A2 vocabulary/context data without changing the existing dictionary."""
import json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
MARKER='\n/* A2_VOCABULARY_EXPANSION_2026_11_24 */\n'
source=(ROOT/'data.js').read_text().split(MARKER)[0]
new=json.loads((ROOT/'scripts/content/a2-verb-additions.json').read_text())
old=json.loads((ROOT/'scripts/content/a2-existing-contexts.json').read_text())
code=(ROOT/'scripts/content/a2-vocabulary-runtime.js').read_text().replace('__NEW_VERBS__',json.dumps(new,ensure_ascii=False,indent=2)).replace('__OLD_CONTEXTS__',json.dumps(old,ensure_ascii=False,indent=2))
code=code.replace('__CONTEXT_AUDIO__',json.dumps(json.loads((ROOT/'scripts/content/a2-context-recordings.json').read_text()),ensure_ascii=False,indent=2))
(ROOT/'data.js').write_text(source+MARKER+code)
listing=[f'Дополнение A2: {len(new)} новых глаголов и безличных форм. Общий каталог: {64+len(new)} записей.','Согласовано 24 ноября 2026.','', 'В B1 оставлены: αισθάνομαι, λατρεύω, ανυπομονώ, πνίγομαι, ανησυχώ.','']
listing += [f'{i}. {v["greek"]} — {v["russian"]}.' for i,v in enumerate(new,1)]
(ROOT/'docs/learning/a2-verbs-additions-2026-11-24.txt').write_text('\n'.join(listing)+'\n')
print(f'Built {len(new)} additions and {len(old)} original-verb contexts.')

# Save the two editorial learning sets alongside the full list of additions.
import re
runtime=(ROOT/'scripts/content/a2-vocabulary-runtime.js').read_text()
core_additions=set(re.findall(r"'([^']+)'",runtime.split('const A2_CORE_ADDITIONS=new Set([',1)[1].split(']);',1)[0]))
original_extra={'κλέβω','παίρνω μέρος'}
original_names=list(old)
original_translations=dict(re.findall(r"greek:\s*'([^']+)'[^}]*?russian:\s*'([^']+)'",source))
all_entries=[(name,original_translations[name],name not in original_extra) for name in original_names]+[(v['greek'],v['russian'],v['greek'] in core_additions) for v in new]
sets=['Учебные наборы A2 — 24 ноября 2026','Это авторское распределение по приоритету подготовки, не официальный обязательный список экзамена.','']
for core,title in [(True,'Основные для подготовки к A2'),(False,'Дополнительные')]:
 entries=[(gr,ru) for gr,ru,is_core in all_entries if is_core==core]
 sets.extend([f'{title}: {len(entries)}',''])
 sets.extend(f'{i}. {gr} — {ru}.' for i,(gr,ru) in enumerate(entries,1))
 sets.append('')
sets.append('В интерфейсе A2 дополнительный набор также включает общую запись ανησυχώ из проверенного урока: всего 75 дополнительных.')
(ROOT/'docs/learning/a2-verb-learning-sets-2026-11-24.txt').write_text('\n'.join(sets)+'\n')
