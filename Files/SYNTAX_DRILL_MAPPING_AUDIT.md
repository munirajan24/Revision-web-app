# Kotlin/Java Syntax Drill Mapping Audit

Scope: Kotlin and Java syntax questions only. Android, interview, and other
question sets are intentionally excluded.

Every Kotlin/Java Syntax Drill question has a stable ID. The Syntax page maps
questions only to same-language reference rows supported by the question,
snippet, correct answer, answer explanation, or memory tip. Distractor options
do not count as mapping evidence.

## Question mapping coverage

| Syntax topic | Drill questions | Questions mapped | Reference rows needing questions |
| --- | ---: | ---: | ---: |
| Core data access | 12 | 12 mapped | 6 |
| Iteration | 16 | 16 mapped | 0 |
| Collections | 78 | 78 mapped | 45 |
| Everyday syntax | 24 | 24 mapped | 3 |
| Strings | 48 | 48 mapped | 2 |
| **Total** | **178** | **178 questions mapped** | **56 rows** |

- Unmapped Kotlin/Java syntax questions: **0**
- Kotlin/Java syntax reference rows without a Q&A-supported drill question: **56**
- Mapping language is restricted to the question's `asked` language; Kotlin
  questions never count toward Java rows, and Java questions never count toward
  Kotlin rows.

## Missing-question tracking

Each key uses `topicId/conceptId/language/rowIndex`; `rowIndex` is zero-based,
matching the Syntax reference data. Add a Q&A-supported question for each row
below, then remove its entry after the audit test confirms the mapping.

| Tracking key | Syntax reference row |
| --- | --- |
| `data-access/length-and-size/kotlin/1` | `.size` |
| `data-access/length-and-size/java/2` | `.size()` |
| `data-access/index-items/kotlin/1` | `items[index]` |
| `data-access/subranges/kotlin/1` | `items.subList(start, end)` |
| `data-access/subranges/kotlin/2` | `items.copyOfRange(start, end)` |
| `data-access/subranges/java/0` | `value.substring(start, end)` |
| `collections/create-collections/java/0` | `List.of(values)` |
| `collections/create-collections/java/2` | `Set.of(...) / Map.of(...)` |
| `collections/add-remove/java/0` | `items.add(value)` |
| `collections/membership/java/0` | `items.contains(value)` |
| `collections/map-lookup/java/1` | `map.put(key, value)` |
| `collections/transform-collections/kotlin/1` | `items.map { transform }` |
| `collections/transform-collections/java/1` | `items.stream().map(transform).toList()` |
| `collections/list-creation/kotlin/2` | `mutableListOf<T>()` |
| `collections/list-creation/java/0` | `List.of(values)` |
| `collections/list-access/kotlin/0` | `list[index]` |
| `collections/list-access/java/2` | `list.set(index, value)` |
| `collections/list-search/kotlin/0` | `value in list` |
| `collections/list-search/java/0` | `list.contains(value)` |
| `collections/list-search/java/2` | `list.indexOf(value)` |
| `collections/list-modify/kotlin/0` | `list.add(value)` |
| `collections/list-modify/kotlin/2` | `list.remove(value)` |
| `collections/list-modify/java/0` | `list.add(value)` |
| `collections/list-modify/java/1` | `list.add(index, value)` |
| `collections/list-operations/kotlin/0` | `list.filter { predicate }` |
| `collections/list-operations/kotlin/2` | `list.distinct()` |
| `collections/list-operations/java/0` | `list.stream().filter(predicate).toList()` |
| `collections/list-operations/java/1` | `list.stream().map(transform).toList()` |
| `collections/list-operations/java/2` | `list.stream().distinct().toList()` |
| `collections/set-creation/java/1` | `new HashSet<>(values)` |
| `collections/set-creation/java/2` | `new HashSet<>()` |
| `collections/set-operations/kotlin/1` | `set.add(value)` |
| `collections/set-operations/kotlin/2` | `set.remove(value)` |
| `collections/set-operations/java/1` | `set.add(value)` |
| `collections/set-operations/java/2` | `set.remove(value)` |
| `collections/set-algebra/kotlin/2` | `first subtract second` |
| `collections/set-algebra/java/1` | `first.retainAll(second)` |
| `collections/set-algebra/java/2` | `first.removeAll(second)` |
| `collections/map-creation/kotlin/1` | `mutableMapOf(key to value)` |
| `collections/map-creation/kotlin/2` | `hashMapOf(key to value)` |
| `collections/map-operations/kotlin/0` | `map[key]` |
| `collections/map-operations/kotlin/1` | `map.getOrDefault(key, default)` |
| `collections/map-operations/kotlin/2` | `map[key] = value` |
| `collections/map-operations/java/2` | `map.put(key, value)` |
| `collections/map-operations/java/3` | `map.putIfAbsent(key, value)` |
| `collections/map-membership/java/0` | `map.containsKey(key)` |
| `collections/map-removal/java/0` | `map.remove(key)` |
| `collections/map-views/java/0` | `map.keySet()` |
| `collections/collection-status/kotlin/0` | `items.isEmpty()` |
| `collections/collection-status/kotlin/2` | `items.clear()` |
| `collections/collection-status/java/2` | `items.clear()` |
| `everyday-syntax/null-handling/kotlin/1` | `value ?: fallback` |
| `everyday-syntax/conversions/java/1` | `String.valueOf(value)` |
| `everyday-syntax/higher-order-functions/java/1` | `calculate(4, 2, (a, b) -> a + b)` |
| `strings/string-search/java/0` | `text.contains(part)` |
| `strings/string-empty-blank/kotlin/0` | `text.isEmpty()` |
