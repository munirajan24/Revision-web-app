# Syntax Reference

Complete export of the app Syntax tab, including Kotlin and Java syntax, examples, concept notes, and return types.

**5 topics · 44 concepts · 192 language-specific reference rows**

## Contents
- [Core data access](#data-access)
- [Iteration](#iteration)
- [Collections](#collections)
- [Everyday syntax](#everyday-syntax)
- [Strings](#strings)

## Core data access

### Find length or size

#### Kotlin

> Kotlin String.length and array/collection size are properties, so they do not use parentheses.

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| String | `.length` | `Int` | `input.length` |
| Array | `.size` | `Int` | `numbers.size` |
| List, Set, or Map | `.size` | `Int` | `items.size` |

#### Java

> Java String.length() and collection size() are methods; array length is a field.

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| String | `.length()` | `int` | `input.length()` |
| Array | `.length` | `int` | `numbers.length` |
| List, Set, or Map | `.size()` | `int` | `items.size()` |

### Get an item by index

#### Kotlin

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| String character | `value[index]` | `Char` | `input[0]` |
| Array or List item | `items[index]` | `T` | `numbers[0]` |

#### Java

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| String character | `value.charAt(index)` | `char` | `input.charAt(0)` |
| Array or List item | `items[index]` | `T` | `numbers[0]` |

### Get a subrange

#### Kotlin

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| String range | `value.substring(start, end)` | `String` | `input.substring(0, 3)` |
| List range | `items.subList(start, end)` | `List<T>` | `items.subList(0, 3)` |
| Array range | `items.copyOfRange(start, end)` | `Array<T>` | `numbers.copyOfRange(0, 3)` |

#### Java

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| String range | `value.substring(start, end)` | `String` | `input.substring(0, 3)` |
| List range | `items.subList(start, end)` | `List<T>` | `items.subList(0, 3)` |
| Array range | `Arrays.copyOfRange(items, start, end)` | `T[]` | `Arrays.copyOfRange(numbers, 0, 3)` |

## Iteration

### Loop over a range

#### Kotlin

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Inclusive range | `for (i in start..end)` | `No value (loop)` | `for (i in 0..4) { println(i) }` |

#### Java

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Inclusive range | `for (int i = start; i <= end; i++)` | `No value (loop)` | `for (int i = 0; i <= 4; i++) { System.out.println(i); }` |

### Visit every item

#### Kotlin

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Array or collection | `for (item in items)` | `No value (loop)` | `for (item in names) { println(item) }` |

#### Java

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Array or Iterable | `for (Type item : items)` | `No value (loop)` | `for (String item : names) { System.out.println(item); }` |

### Visit index and item

#### Kotlin

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Collection with index | `items.withIndex()` | `Iterable<IndexedValue<T>>` | `for ((index, item) in names.withIndex()) { println("$index: $item") }` |

#### Java

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Indexed collection loop | `items.get(index)` | `T` | `for (int i = 0; i < names.size(); i++) { System.out.println(i + ": " + names.get(i)); }` |

### Visit map entries

#### Kotlin

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Key and value | `for ((key, value) in map)` | `No value (loop)` | `for ((key, value) in scores) { println("$key: $value") }` |

#### Java

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Key and value | `map.entrySet()` | `Set<Map.Entry<K, V>>` | `for (var entry : scores.entrySet()) { System.out.println(entry.getKey() + ": " + entry.getValue()); }` |

## Collections

### Create collections

#### Kotlin

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Read-only List | `listOf(values)` | `List<T>` | `val names = listOf("Ada", "Lin")` |
| Mutable List | `mutableListOf(values)` | `MutableList<T>` | `val names = mutableListOf("Ada", "Lin")` |
| Set or Map | `setOf(...) / mapOf(...)` | `Set<T> / Map<K, V>` | `val scores = mapOf("Ada" to 95)` |

#### Java

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Unmodifiable List | `List.of(values)` | `List<T>` | `var names = List.of("Ada", "Lin");` |
| Mutable List | `new ArrayList<>(values)` | `ArrayList<T>` | `var names = new ArrayList<>(List.of("Ada", "Lin"));` |
| Set or Map | `Set.of(...) / Map.of(...)` | `Set<T> / Map<K, V>` | `var scores = Map.of("Ada", 95);` |

### Add or remove an item

#### Kotlin

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Add to mutable collection | `items.add(value)` | `Boolean` | `names.add("Sam")` |
| Remove from collection | `items.remove(value)` | `Boolean` | `names.remove("Lin")` |

#### Java

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Add to collection | `items.add(value)` | `boolean` | `names.add("Sam");` |
| Remove from collection | `items.remove(value)` | `boolean` | `names.remove("Lin");` |

### Check whether a value exists

#### Kotlin

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| List or Set value | `value in items` | `Boolean` | `"Ada" in names` |
| Map key | `key in map` | `Boolean` | `"Ada" in scores` |

#### Java

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| List or Set value | `items.contains(value)` | `boolean` | `names.contains("Ada")` |
| Map key | `map.containsKey(key)` | `boolean` | `scores.containsKey("Ada")` |

### Read or update a map value

#### Kotlin

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Read value | `map[key]` | `V?` | `scores["Ada"]` |
| Update mutable map | `map[key] = value` | `Unit (assignment)` | `scores["Ada"] = 98` |

#### Java

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Read value | `map.get(key)` | `V` | `scores.get("Ada")` |
| Update map | `map.put(key, value)` | `V (previous value)` | `scores.put("Ada", 98);` |

### Filter, map, or sort

#### Kotlin

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Filter values | `items.filter { predicate }` | `List<T>` | `numbers.filter { it > 0 }` |
| Transform values | `items.map { transform }` | `List<R>` | `numbers.map { it * 2 }` |
| Sort values | `items.sorted()` | `List<T>` | `numbers.sorted()` |

#### Java

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Filter values | `items.stream().filter(predicate).toList()` | `List<T>` | `numbers.stream().filter(n -> n > 0).toList()` |
| Transform values | `items.stream().map(transform).toList()` | `List<R>` | `numbers.stream().map(n -> n * 2).toList()` |
| Sort values | `items.stream().sorted().toList()` | `List<T>` | `numbers.stream().sorted().toList()` |

### Lists: Create read-only and mutable lists

#### Kotlin

> List is read-only through its interface, but listOf() does not guarantee a deeply immutable object.

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Read-only List | `listOf(values)` | `List<T>` | `val names = listOf("Ada", "Lin")` |
| Mutable List | `mutableListOf(values)` | `MutableList<T>` | `val names = mutableListOf("Ada", "Lin")` |
| Empty mutable List | `mutableListOf<T>()` | `MutableList<T>` | `val names = mutableListOf<String>()` |

#### Java

> List.of() creates an unmodifiable list; ArrayList is mutable.

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Unmodifiable List | `List.of(values)` | `List<T>` | `var names = List.of("Ada", "Lin");` |
| Mutable List | `new ArrayList<>(values)` | `ArrayList<T>` | `var names = new ArrayList<>(List.of("Ada", "Lin"));` |
| Empty mutable List | `new ArrayList<>()` | `ArrayList<T>` | `List<String> names = new ArrayList<>();` |

### Lists: Read and update items

#### Kotlin

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Read by index | `list[index]` | `T` | `names[0]` |
| Read safely by index | `list.getOrNull(index)` | `T?` | `names.getOrNull(5)` |
| Replace at index | `list[index] = value` | `Unit (assignment)` | `names[0] = "Sam"` |

#### Java

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Read by index | `list.get(index)` | `T` | `names.get(0)` |
| Read safely by index | `index < list.size() ? list.get(index) : null` | `T?` | `int i = 5; String name = i < names.size() ? names.get(i) : null;` |
| Replace at index | `list.set(index, value)` | `T (previous value)` | `names.set(0, "Sam");` |

### Lists: Find items

#### Kotlin

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Check for a value | `value in list` | `Boolean` | `"Ada" in names` |
| Find first matching item | `list.firstOrNull { predicate }` | `T?` | `names.firstOrNull { it.startsWith("A") }` |
| Find value index | `list.indexOf(value)` | `Int` | `names.indexOf("Ada")` |

#### Java

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Check for a value | `list.contains(value)` | `boolean` | `names.contains("Ada")` |
| Find first matching item | `list.stream().filter(predicate).findFirst()` | `Optional<T>` | `names.stream().filter(name -> name.startsWith("A")).findFirst()` |
| Find value index | `list.indexOf(value)` | `int` | `names.indexOf("Ada")` |

### Lists: Add and remove items

#### Kotlin

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Add to end | `list.add(value)` | `Boolean` | `names.add("Sam")` |
| Insert at index | `list.add(index, value)` | `Unit` | `names.add(0, "Sam")` |
| Remove by value | `list.remove(value)` | `Boolean` | `names.remove("Lin")` |
| Remove and return by index | `list.removeAt(index)` | `T` | `val removed = names.removeAt(0)` |

#### Java

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Add to end | `list.add(value)` | `boolean` | `names.add("Sam");` |
| Insert at index | `list.add(index, value)` | `void` | `names.add(0, "Sam");` |
| Remove by value | `list.remove(value)` | `boolean` | `names.remove("Lin");` |
| Remove and return by index | `list.remove(index)` | `T` | `String removed = names.remove(0);` |

### Lists: Transform and join

#### Kotlin

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Filter items | `list.filter { predicate }` | `List<T>` | `names.filter { it.length > 3 }` |
| Transform items | `list.map { transform }` | `List<R>` | `names.map { it.uppercase() }` |
| Remove duplicates | `list.distinct()` | `List<T>` | `names.distinct()` |
| Join as text | `list.joinToString(separator)` | `String` | `names.joinToString(", ")` |

#### Java

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Filter items | `list.stream().filter(predicate).toList()` | `List<T>` | `names.stream().filter(name -> name.length() > 3).toList()` |
| Transform items | `list.stream().map(transform).toList()` | `List<R>` | `names.stream().map(String::toUpperCase).toList()` |
| Remove duplicates | `list.stream().distinct().toList()` | `List<T>` | `names.stream().distinct().toList()` |
| Join as text | `String.join(separator, list)` | `String` | `String.join(", ", names)` |

### Sets: Create read-only, mutable, and hash sets

#### Kotlin

> setOf() exposes a read-only Set; mutableSetOf() is mutable; hashSetOf() creates a HashSet.

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Read-only Set | `setOf(values)` | `Set<T>` | `val tags = setOf("kotlin", "java")` |
| Mutable Set | `mutableSetOf(values)` | `MutableSet<T>` | `val tags = mutableSetOf("kotlin", "java")` |
| HashSet | `hashSetOf(values)` | `HashSet<T>` | `val tags = hashSetOf("kotlin", "java")` |

#### Java

> Set.of() is unmodifiable; HashSet is mutable and does not guarantee iteration order.

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Unmodifiable Set | `Set.of(values)` | `Set<T>` | `var tags = Set.of("kotlin", "java");` |
| Mutable Set | `new HashSet<>(values)` | `HashSet<T>` | `var tags = new HashSet<>(Set.of("kotlin", "java"));` |
| Empty HashSet | `new HashSet<>()` | `HashSet<T>` | `Set<String> tags = new HashSet<>();` |

### Sets: Check, add, and remove values

#### Kotlin

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Check for a value | `value in set` | `Boolean` | `"kotlin" in tags` |
| Add to mutable Set | `set.add(value)` | `Boolean` | `tags.add("java")` |
| Remove from mutable Set | `set.remove(value)` | `Boolean` | `tags.remove("java")` |

#### Java

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Check for a value | `set.contains(value)` | `boolean` | `tags.contains("kotlin")` |
| Add to Set | `set.add(value)` | `boolean` | `tags.add("java");` |
| Remove from Set | `set.remove(value)` | `boolean` | `tags.remove("java");` |

### Sets: Combine and compare sets

#### Kotlin

> Kotlin union/intersect/subtract return new sets and leave the original sets unchanged.

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Union | `first union second` | `Set<T>` | `firstTags union secondTags` |
| Intersection | `first intersect second` | `Set<T>` | `firstTags intersect secondTags` |
| Difference | `first subtract second` | `Set<T>` | `firstTags subtract secondTags` |

#### Java

> These Java bulk operations mutate the receiver Set.

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Union into first Set | `first.addAll(second)` | `boolean` | `firstTags.addAll(secondTags);` |
| Intersection in first Set | `first.retainAll(second)` | `boolean` | `firstTags.retainAll(secondTags);` |
| Difference from first Set | `first.removeAll(second)` | `boolean` | `firstTags.removeAll(secondTags);` |

### Maps and HashMaps: Create read-only and mutable maps

#### Kotlin

> Map is read-only through its interface; mutableMapOf() and hashMapOf() allow updates.

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Read-only Map | `mapOf(key to value)` | `Map<K, V>` | `val scores = mapOf("Ada" to 95)` |
| Mutable Map | `mutableMapOf(key to value)` | `MutableMap<K, V>` | `val scores = mutableMapOf("Ada" to 95)` |
| HashMap | `hashMapOf(key to value)` | `HashMap<K, V>` | `val scores = hashMapOf("Ada" to 95)` |

#### Java

> Map.of() is unmodifiable; HashMap is mutable and does not guarantee iteration order.

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Unmodifiable Map | `Map.of(key, value)` | `Map<K, V>` | `var scores = Map.of("Ada", 95);` |
| Mutable Map | `new HashMap<>(source)` | `HashMap<K, V>` | `var scores = new HashMap<>(Map.of("Ada", 95));` |
| Empty HashMap | `new HashMap<>()` | `HashMap<K, V>` | `Map<String, Integer> scores = new HashMap<>();` |

### Maps and HashMaps: Read and update values

#### Kotlin

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Read value | `map[key]` | `V?` | `scores["Ada"]` |
| Read with a default | `map.getOrDefault(key, default)` | `V` | `scores.getOrDefault("Lin", 0)` |
| Insert or replace | `map[key] = value` | `Unit (assignment)` | `scores["Ada"] = 98` |
| Get or create value | `map.getOrPut(key) { default }` | `V` | `scores.getOrPut("Lin") { 0 }` |

#### Java

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Read value | `map.get(key)` | `V` | `scores.get("Ada")` |
| Read with a default | `map.getOrDefault(key, default)` | `V` | `scores.getOrDefault("Lin", 0)` |
| Insert or replace | `map.put(key, value)` | `V (previous value)` | `scores.put("Ada", 98);` |
| Insert only if absent | `map.putIfAbsent(key, value)` | `V (previous value)` | `scores.putIfAbsent("Lin", 0);` |

### Maps and HashMaps: Check keys and values

#### Kotlin

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Check for a key | `key in map` | `Boolean` | `"Ada" in scores` |
| Check for a value | `value in map.values` | `Boolean` | `95 in scores.values` |

#### Java

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Check for a key | `map.containsKey(key)` | `boolean` | `scores.containsKey("Ada")` |
| Check for a value | `map.containsValue(value)` | `boolean` | `scores.containsValue(95)` |

### Maps and HashMaps: Remove entries

#### Kotlin

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Remove by key | `map.remove(key)` | `V?` | `scores.remove("Ada")` |
| Remove matching key and value | `map.remove(key, value)` | `Boolean` | `scores.remove("Ada", 95)` |

#### Java

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Remove by key | `map.remove(key)` | `V` | `scores.remove("Ada");` |
| Remove matching key and value | `map.remove(key, value)` | `boolean` | `scores.remove("Ada", 95);` |

### Maps and HashMaps: Get keys, values, and entries

#### Kotlin

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Keys | `map.keys` | `Set<K>` | `scores.keys` |
| Values | `map.values` | `Collection<V>` | `scores.values` |
| Key-value entries | `map.entries` | `Set<Map.Entry<K, V>>` | `scores.entries` |

#### Java

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Keys | `map.keySet()` | `Set<K>` | `scores.keySet()` |
| Values | `map.values()` | `Collection<V>` | `scores.values()` |
| Key-value entries | `map.entrySet()` | `Set<Map.Entry<K, V>>` | `scores.entrySet()` |

### Collections: Check empty state and clear

#### Kotlin

> clear() is available on mutable collections only.

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Check empty | `items.isEmpty()` | `Boolean` | `names.isEmpty()` |
| Check not empty | `items.isNotEmpty()` | `Boolean` | `names.isNotEmpty()` |
| Clear mutable collection | `items.clear()` | `Unit` | `names.clear()` |

#### Java

> clear() mutates the collection and may throw UnsupportedOperationException on unmodifiable collections.

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Check empty | `items.isEmpty()` | `boolean` | `names.isEmpty()` |
| Check not empty | `!items.isEmpty()` | `boolean` | `!names.isEmpty()` |
| Clear mutable collection | `items.clear()` | `void` | `names.clear();` |

## Everyday syntax

### Declare a variable

#### Kotlin

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Read-only reference | `val name = value` | `String` | `val name = "Ada"` |
| Reassignable reference | `var count = value` | `Int` | `var count = 0` |

#### Java

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Read-only reference | `final Type name = value` | `String` | `final String name = "Ada";` |
| Reassignable variable | `Type name = value` | `int` | `int count = 0;` |

### Choose with a condition

#### Kotlin

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| If / else | `if (condition) { ... } else { ... }` | `No value (statement)` | `if (score >= 60) { result = "Pass" } else { result = "Retry" }` |

#### Java

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| If / else | `if (condition) { ... } else { ... }` | `No value (statement)` | `if (score >= 60) { result = "Pass"; } else { result = "Retry"; }` |

### Declare a function or method

#### Kotlin

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Return a value | `fun name(arg: Type): Type` | `Int` | `fun add(a: Int, b: Int): Int = a + b` |

#### Java

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Return a value | `static Type name(Type arg)` | `int` | `static int add(int a, int b) { return a + b; }` |

### Accept and pass a function

#### Kotlin

> A function is higher-order when it accepts or returns another function. Kotlin function types use (Input) -> Output.

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Accept a function parameter | `operation: (Int, Int) -> Int` | `Int` | `fun calculate(a: Int, b: Int, operation: (Int, Int) -> Int) = operation(a, b)` |
| Pass a lambda argument | `calculate(4, 2) { a, b -> a + b }` | `Int` | `val sum = calculate(4, 2) { a, b -> a + b }` |

#### Java

> Java commonly uses functional interfaces such as IntBinaryOperator, with lambdas passed as arguments.

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Accept a function parameter | `IntBinaryOperator operation` | `int` | `static int calculate(int a, int b, IntBinaryOperator operation) { return operation.applyAsInt(a, b); }` |
| Pass a lambda argument | `calculate(4, 2, (a, b) -> a + b)` | `int` | `int sum = calculate(4, 2, (a, b) -> a + b);` |

### Handle a possibly missing value

#### Kotlin

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Safe call | `value?.property` | `Int?` | `name?.length` |
| Fallback value | `value ?: fallback` | `String` | `name ?: "Guest"` |

#### Java

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Null check | `value != null` | `No value (statement)` | `if (name != null) { name.length(); }` |
| Fallback value | `value != null ? value : fallback` | `String` | `name != null ? name : "Guest"` |

### Convert common types

#### Kotlin

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| String to Int | `value.toInt()` | `Int` | `"42".toInt()` |
| Number to String | `value.toString()` | `String` | `42.toString()` |

#### Java

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| String to Int | `Integer.parseInt(value)` | `int` | `Integer.parseInt("42")` |
| Number to String | `String.valueOf(value)` | `String` | `String.valueOf(42)` |

## Strings

### Find string length

#### Kotlin

> String.length is a property, so it does not use parentheses.

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Character count | `text.length` | `Int` | `input.length` |

#### Java

> String.length() is a method, so it uses parentheses.

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Character count | `text.length()` | `int` | `input.length()` |

### Change letter case

#### Kotlin

> String operations return a new String; the original is unchanged.

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Lowercase | `text.lowercase()` | `String` | `"HELLO".lowercase()` |
| Uppercase | `text.uppercase()` | `String` | `"hello".uppercase()` |

#### Java

> String operations return a new String; Locale.ROOT avoids locale-specific case changes.

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Lowercase | `text.toLowerCase(Locale.ROOT)` | `String` | `"HELLO".toLowerCase(Locale.ROOT)` |
| Uppercase | `text.toUpperCase(Locale.ROOT)` | `String` | `"hello".toUpperCase(Locale.ROOT)` |

### Compare string contents

#### Kotlin

> Kotlin == compares String content.

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Equal content | `first == second` | `Boolean` | `"cat" == "cat"` |

#### Java

> Use equals() to compare String content; Java == compares object references.

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Equal content | `first.equals(second)` | `boolean` | `"cat".equals("cat")` |

### Search within a string

#### Kotlin

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Contains text | `text.contains(part)` | `Boolean` | `"revision".contains("vis")` |
| Starts with | `text.startsWith(prefix)` | `Boolean` | `"revision".startsWith("re")` |
| Ends with | `text.endsWith(suffix)` | `Boolean` | `"revision".endsWith("ion")` |

#### Java

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Contains text | `text.contains(part)` | `boolean` | `"revision".contains("vis")` |
| Starts with | `text.startsWith(prefix)` | `boolean` | `"revision".startsWith("re")` |
| Ends with | `text.endsWith(suffix)` | `boolean` | `"revision".endsWith("ion")` |

### Remove surrounding whitespace

#### Kotlin

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Both ends | `text.trim()` | `String` | `"  hello  ".trim()` |
| Leading whitespace | `text.trimStart()` | `String` | `"  hello  ".trimStart()` |
| Trailing whitespace | `text.trimEnd()` | `String` | `"  hello  ".trimEnd()` |

#### Java

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Both ends | `text.strip()` | `String` | `"  hello  ".strip()` |
| Leading whitespace | `text.stripLeading()` | `String` | `"  hello  ".stripLeading()` |
| Trailing whitespace | `text.stripTrailing()` | `String` | `"  hello  ".stripTrailing()` |

### Replace text

#### Kotlin

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Replace literal text | `text.replace(old, new)` | `String` | `"red fox".replace("red", "blue")` |

#### Java

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Replace literal text | `text.replace(target, replacement)` | `String` | `"red fox".replace("red", "blue")` |

### Split into parts

#### Kotlin

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Split by delimiter | `text.split(delimiter)` | `List<String>` | `"red,blue".split(",")` |

#### Java

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Split by regex | `text.split(regex)` | `String[]` | `"red,blue".split(",")` |

### Get a character by index

#### Kotlin

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Character at index | `text[index]` | `Char` | `"hello"[0]` |

#### Java

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Character at index | `text.charAt(index)` | `char` | `"hello".charAt(0)` |

### Get part of a string

#### Kotlin

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Start inclusive, end exclusive | `text.substring(start, end)` | `String` | `"hello".substring(1, 4)` |

#### Java

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Start inclusive, end exclusive | `text.substring(start, end)` | `String` | `"hello".substring(1, 4)` |

### Check whether a string is empty or blank

#### Kotlin

> isBlank() is true for an empty string or one containing only whitespace.

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Empty | `text.isEmpty()` | `Boolean` | `"".isEmpty()` |
| Empty or whitespace | `text.isBlank()` | `Boolean` | `"  ".isBlank()` |

#### Java

> isBlank() is available in Java 11 and later.

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Empty | `text.isEmpty()` | `boolean` | `"".isEmpty()` |
| Empty or whitespace | `text.isBlank()` | `boolean` | `"  ".isBlank()` |

### Reverse a string

#### Kotlin

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Return reversed text | `text.reversed()` | `String` | `"hello".reversed()` |

#### Java

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Return reversed text | `StringBuilder(text).reverse()` | `String` | `new StringBuilder("hello").reverse().toString()` |

### Join strings together

#### Kotlin

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Interpolate values | `"$first $second"` | `String` | `"$firstName $lastName"` |
| Concatenate | `first + second` | `String` | `"Hello, " + name` |

#### Java

| Use case | Syntax | Return type | Example |
| --- | --- | --- | --- |
| Concatenate | `first + second` | `String` | `firstName + " " + lastName` |
| Join with delimiter | `String.join(delimiter, values)` | `String` | `String.join(", ", names)` |
