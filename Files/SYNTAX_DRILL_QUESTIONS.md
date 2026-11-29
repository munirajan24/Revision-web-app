# Syntax Drill Question Bank

Hand-authored interviewer-style multiple-choice questions for Core data access and Collections, plus Android topic MCQs. The source of truth is `src/data/syntax-quiz-authored.ts` and `src/data/android-syntax-samples.ts`; syntax answer-card reference rows resolve from `src/data/syntax-reference.ts`.

**88 syntax MCQs · 12 Android MCQs · 100 total**

Every question has four choices. Syntax options include their role, language validity, and explanation. Android questions reveal the full reference sample and key-parts list.

## Contents
- [Core data access](#core-data-access)
- [Collections](#collections)
- [Android topics](#android-topics)

## Core data access

### 1. Kotlin · Find length or size

- **ID:** `syntax:data-access:length-and-size:kotlin:01`
- **Type:** predict
- **Difficulty:** easy
- **Trap round:** No

**Question:** What does this print for input = "Ada"?

**kotlin snippet:**

```kotlin
val input = "Ada"
println(input.length)
```

**Options:**
- **a · correct** `3` — `correct`; valid in: not applicable. The String has three UTF-16 code units.
- **b** `2` — `semanticTrap`; valid in: not applicable. This counts only the gap between character indexes.
- **c** `Compile error: length needs ()` — `otherLanguageTwin`; valid in: not applicable. That is Java method syntax; Kotlin String.length is a property.
- **d** `Runtime error: index out of bounds` — `nearMiss`; valid in: not applicable. Reading length does not index into the String.

**Remember:** Kotlin String length is a property: read it, do not call it.

**Answer card reference rows:**
- **kotlin:** String · `.length` · returns `Int` · example `input.length`
- **java:** String · `.length()` · returns `int` · example `input.length()`

### 2. Java · Find length or size

- **ID:** `syntax:data-access:length-and-size:java:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** Yes

**Question:** In Java, how do you get the element count of int[] numbers?

**Options:**
- **a · correct** `numbers.length` — `correct`; valid in: java. Java arrays expose length as a field.
- **b** `numbers.size` — `otherLanguageTwin`; valid in: kotlin. Kotlin Array has a size property; Java arrays do not.
- **c** `numbers.size()` — `wrongReceiver`; valid in: none. size() belongs to Java collections, not arrays.
- **d** `numbers.getLength()` — `nearMiss`; valid in: none. Java arrays do not define getLength().

**Remember:** Java array: .length; Java List: .size(); Java String: .length().

**Answer card reference rows:**
- **kotlin:** Array · `.size` · returns `Int` · example `numbers.size`
- **java:** Array · `.length` · returns `int` · example `numbers.length`

### 3. Kotlin · Find length or size

- **ID:** `syntax:data-access:length-and-size:kotlin:03`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** Yes

**Question:** Kotlin: which property gives the item count of List<String> items?

**Options:**
- **a · correct** `items.size` — `correct`; valid in: kotlin. Kotlin collection size is a property.
- **b** `items.size()` — `otherLanguageTwin`; valid in: java. Java collections call size() as a method.
- **c** `items.length` — `wrongReceiver`; valid in: none. length belongs to String and arrays, not List.
- **d** `items.getSize()` — `nearMiss`; valid in: none. Kotlin List has no getSize method.

**Remember:** Kotlin collection size is a property; String length is a different property.

**Answer card reference rows:**
- **kotlin:** List, Set, or Map · `.size` · returns `Int` · example `items.size`
- **java:** List, Set, or Map · `.size()` · returns `int` · example `items.size()`

### 4. Java · Find length or size

- **ID:** `syntax:data-access:length-and-size:java:04`
- **Type:** translate
- **Difficulty:** tricky
- **Trap round:** Yes

**Question:** Translate Kotlin input.length to the Java String expression.

**kotlin snippet:**

```kotlin
val count = input.length
```

**Options:**
- **a · correct** `input.length()` — `correct`; valid in: java. Java String length is a method call.
- **b** `input.length` — `otherLanguageTwin`; valid in: kotlin. Kotlin String length is a property.
- **c** `input.size()` — `wrongReceiver`; valid in: none. String has no size method.
- **d** `input.getLength()` — `nearMiss`; valid in: none. Java String has no getLength method.

**Remember:** Kotlin String length is a property; Java String length is a method.

**Answer card reference rows:**
- **kotlin:** String · `.length` · returns `Int` · example `input.length`
- **java:** String · `.length()` · returns `int` · example `input.length()`

### 5. Java · Get an item by index

- **ID:** `syntax:data-access:index-items:java:01`
- **Type:** predict
- **Difficulty:** easy
- **Trap round:** No

**Question:** What character does this print?

**java snippet:**

```java
String input = "Ada";
System.out.println(input.charAt(1));
```

**Options:**
- **a · correct** `a` — `correct`; valid in: not applicable. String indexes start at zero, so index 1 is the second character.
- **b** `A` — `semanticTrap`; valid in: not applicable. Index 1 does not refer to the first character.
- **c** `d` — `nearMiss`; valid in: not applicable. The character d is at index 2.
- **d** `Compile error: use input[1]` — `otherLanguageTwin`; valid in: not applicable. Java String uses charAt(index), not Kotlin bracket access.

**Remember:** Java String: charAt(index); Kotlin String: value[index].

**Answer card reference rows:**
- **kotlin:** String character · `value[index]` · returns `Char` · example `input[0]`
- **java:** String character · `value.charAt(index)` · returns `char` · example `input.charAt(0)`

### 6. Kotlin · Get an item by index

- **ID:** `syntax:data-access:index-items:kotlin:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** Yes

**Question:** Kotlin: which expression reads the first character of input?

**Options:**
- **a · correct** `input[0]` — `correct`; valid in: kotlin. Kotlin String supports indexed character access.
- **b** `input.charAt(0)` — `otherLanguageTwin`; valid in: java. Java String uses charAt; this is not Kotlin String syntax.
- **c** `input.get(0)` — `wrongReceiver`; valid in: none. Kotlin String indexing is not a collection get call.
- **d** `input.charAt[0]` — `nearMiss`; valid in: none. charAt is a method name, not an indexable property.

**Remember:** Kotlin uses brackets for a character; Java calls charAt(index).

**Answer card reference rows:**
- **kotlin:** String character · `value[index]` · returns `Char` · example `input[0]`
- **java:** String character · `value.charAt(index)` · returns `char` · example `input.charAt(0)`

### 7. Java · Get an item by index

- **ID:** `syntax:data-access:index-items:java:03`
- **Type:** spotBug
- **Difficulty:** medium
- **Trap round:** No

**Question:** Which expression does not compile in Java?

**java snippet:**

```java
String input = "Ada";
int[] numbers = {4, 8};
```

**Options:**
- **a** `input.charAt(0)` — `wrongReceiver`; valid in: java. charAt reads a Java String character.
- **b** `numbers[0]` — `wrongReceiver`; valid in: java. Java arrays use bracket indexing.
- **c · correct** `input[0]` — `correct`; valid in: none. Java String is not indexed with brackets.
- **d** `input.length()` — `otherLanguageTwin`; valid in: java. Java String length is a method.

**Remember:** Brackets index Java arrays; Java String needs charAt(index).

**Answer card reference rows:**
- **kotlin:** String character · `value[index]` · returns `Char` · example `input[0]`
- **java:** String character · `value.charAt(index)` · returns `char` · example `input.charAt(0)`
- **kotlin:** Array or List item · `items[index]` · returns `T` · example `numbers[0]`
- **java:** Array or List item · `items[index]` · returns `T` · example `numbers[0]`

### 8. Kotlin · Get an item by index

- **ID:** `syntax:data-access:index-items:kotlin:04`
- **Type:** chooseTool
- **Difficulty:** tricky
- **Trap round:** Yes

**Question:** Kotlin: which is the most idiomatic expression to read the character at index from input?

**Options:**
- **a · correct** `input[index]` — `correct`; valid in: kotlin. Kotlin String indexing uses brackets and returns Char.
- **b** `input.charAt(index)` — `otherLanguageTwin`; valid in: java. Java String reads a character with charAt(index).
- **c** `input.get(index)` — `nearMiss`; valid in: kotlin. This valid Kotlin call works, but bracket indexing is more idiomatic.
- **d** `input.charAt[index]` — `wrongReceiver`; valid in: none. charAt is a Java method, not an indexable property.

**Remember:** The receiver is a String, so this expression yields one Char.

**Answer card reference rows:**
- **kotlin:** String character · `value[index]` · returns `Char` · example `input[0]`
- **java:** String character · `value.charAt(index)` · returns `char` · example `input.charAt(0)`

### 9. Kotlin · Get a subrange

- **ID:** `syntax:data-access:subranges:kotlin:01`
- **Type:** predict
- **Difficulty:** easy
- **Trap round:** No

**Question:** What value is printed? The substring end index is 4.

**kotlin snippet:**

```kotlin
val input = "Kotlin"
println(input.substring(1, 4))
```

**Options:**
- **a · correct** `otl` — `correct`; valid in: not applicable. Indexes 1, 2, and 3 are included; 4 is excluded.
- **b** `otli` — `semanticTrap`; valid in: not applicable. The end index is exclusive, so index 4 is not copied.
- **c** `Kotl` — `nearMiss`; valid in: not applicable. The start index is 1, so index 0 is omitted.
- **d** `Runtime error: index out of bounds` — `nearMiss`; valid in: not applicable. Both indexes are inside this six-character String.

**Remember:** For substring(start, end), count up to—but not including—the end.

**Answer card reference rows:**
- **kotlin:** String range · `value.substring(start, end)` · returns `String` · example `input.substring(0, 3)`
- **java:** String range · `value.substring(start, end)` · returns `String` · example `input.substring(0, 3)`

### 10. Java · Get a subrange

- **ID:** `syntax:data-access:subranges:java:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Java: which call copies indexes 0 through 2 from int[] numbers?

**Options:**
- **a · correct** `Arrays.copyOfRange(numbers, 0, 3)` — `correct`; valid in: java. The upper bound is exclusive, so 3 copies indexes 0, 1, and 2.
- **b** `numbers.copyOfRange(0, 3)` — `otherLanguageTwin`; valid in: kotlin. Java arrays use the Arrays utility; Kotlin arrays have the receiver method.
- **c** `numbers.subList(0, 3)` — `wrongReceiver`; valid in: none. subList applies to Lists, not arrays.
- **d** `Arrays.copyRange(numbers, 0, 3)` — `nearMiss`; valid in: none. The method is named copyOfRange.

**Remember:** Both copyOfRange forms use an exclusive end; Java calls the Arrays utility.

**Answer card reference rows:**
- **kotlin:** Array range · `items.copyOfRange(start, end)` · returns `Array<T>` · example `numbers.copyOfRange(0, 3)`
- **java:** Array range · `Arrays.copyOfRange(items, start, end)` · returns `T[]` · example `Arrays.copyOfRange(numbers, 0, 3)`

### 11. Java · Get a subrange

- **ID:** `syntax:data-access:subranges:java:03`
- **Type:** spotBug
- **Difficulty:** medium
- **Trap round:** No

**Question:** Which expression cannot produce a List range in Java?

**java snippet:**

```java
List<String> items = List.of("A", "B");
int[] numbers = {1, 2};
```

**Options:**
- **a** `items.subList(0, 1)` — `wrongReceiver`; valid in: java. List.subList returns a view from start inclusive to end exclusive.
- **b** `items.get(0)` — `wrongReceiver`; valid in: java. List.get reads one indexed element.
- **c · correct** `numbers.subList(0, 1)` — `correct`; valid in: none. Arrays do not have subList; use Arrays.copyOfRange.
- **d** `items.size()` — `otherLanguageTwin`; valid in: java. Java List size is a method.

**Remember:** List subList is a view; array ranges use copyOfRange.

**Answer card reference rows:**
- **kotlin:** List range · `items.subList(start, end)` · returns `List<T>` · example `items.subList(0, 3)`
- **java:** List range · `items.subList(start, end)` · returns `List<T>` · example `items.subList(0, 3)`
- **kotlin:** Array range · `items.copyOfRange(start, end)` · returns `Array<T>` · example `numbers.copyOfRange(0, 3)`
- **java:** Array range · `Arrays.copyOfRange(items, start, end)` · returns `T[]` · example `Arrays.copyOfRange(numbers, 0, 3)`

### 12. Kotlin · Get a subrange

- **ID:** `syntax:data-access:subranges:kotlin:04`
- **Type:** chooseTool
- **Difficulty:** tricky
- **Trap round:** No

**Question:** Kotlin: which call returns indexes 1, 2, and 3 using an exclusive end index?

**Options:**
- **a · correct** `input.substring(1, 4)` — `correct`; valid in: kotlin, java. The end index 4 is exclusive, so indexes 1 through 3 are returned.
- **b** `input.substring(1, 3)` — `semanticTrap`; valid in: none. This stops before index 3, returning only indexes 1 and 2.
- **c** `input.subString(1, 4)` — `nearMiss`; valid in: none. The method name is case-sensitive: substring.
- **d** `input.substring(1, 5)` — `nearMiss`; valid in: none. This includes index 4, which is outside the requested range.

**Remember:** The requested indexes stop at 3, so pass 4 as the exclusive end.

**Answer card reference rows:**
- **kotlin:** String range · `value.substring(start, end)` · returns `String` · example `input.substring(0, 3)`
- **java:** String range · `value.substring(start, end)` · returns `String` · example `input.substring(0, 3)`

## Collections

### 1. Kotlin · Create collections

- **ID:** `syntax:collections:create-collections:kotlin:01`
- **Type:** predict
- **Difficulty:** easy
- **Trap round:** Yes

**Question:** What happens when this code tries to append a name?

**kotlin snippet:**

```kotlin
val names = listOf("Ada", "Lin")
names.add("Sam")
```

**Options:**
- **a · correct** `Compile error: List has no add` — `correct`; valid in: not applicable. listOf returns a read-only List interface.
- **b** `Compiles and names now has 3 items` — `semanticTrap`; valid in: not applicable. Use mutableListOf for a List that supports add.
- **c** `Compiles, then throws UnsupportedOperationException` — `otherLanguageTwin`; valid in: not applicable. That runtime behavior describes Java List.of in this scenario.
- **d** `Compiles; add returns false and leaves it unchanged` — `nearMiss`; valid in: not applicable. Kotlin read-only List does not expose add at compile time.

**Remember:** Kotlin listOf is read-only at the type level; choose mutableListOf to add.

**Answer card reference rows:**
- **kotlin:** Read-only List · `listOf(values)` · returns `List<T>` · example `val names = listOf("Ada", "Lin")`
- **java:** Unmodifiable List · `List.of(values)` · returns `List<T>` · example `var names = List.of("Ada", "Lin");`
- **kotlin:** Mutable List · `mutableListOf(values)` · returns `MutableList<T>` · example `val names = mutableListOf("Ada", "Lin")`
- **java:** Mutable List · `new ArrayList<>(values)` · returns `ArrayList<T>` · example `var names = new ArrayList<>(List.of("Ada", "Lin"));`

### 2. Java · Create collections

- **ID:** `syntax:collections:create-collections:java:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Java: which expression creates a mutable copy of a List.of result?

**Options:**
- **a · correct** `new ArrayList<>(List.of("Ada", "Lin"))` — `correct`; valid in: java. ArrayList is mutable and copies the source elements.
- **b** `mutableListOf("Ada", "Lin")` — `otherLanguageTwin`; valid in: kotlin. This is Kotlin collection factory syntax.
- **c** `List.of("Ada", "Lin").add("Sam")` — `wrongReceiver`; valid in: none. List.of returns an unmodifiable list; add throws at runtime.
- **d** `ArrayList.of("Ada", "Lin")` — `nearMiss`; valid in: none. ArrayList has no static of factory.

**Remember:** Wrap List.of in new ArrayList when Java code must mutate the list.

**Answer card reference rows:**
- **kotlin:** Mutable List · `mutableListOf(values)` · returns `MutableList<T>` · example `val names = mutableListOf("Ada", "Lin")`
- **java:** Mutable List · `new ArrayList<>(values)` · returns `ArrayList<T>` · example `var names = new ArrayList<>(List.of("Ada", "Lin"));`

### 3. Kotlin · Create collections

- **ID:** `syntax:collections:create-collections:kotlin:03`
- **Type:** spotBug
- **Difficulty:** medium
- **Trap round:** No

**Question:** Which declaration does not compile as a Kotlin Map?

**kotlin snippet:**

```kotlin
val readOnly = mapOf("Ada" to 95)
val writable = mutableMapOf("Ada" to 95)
```

**Options:**
- **a** `readOnly.containsKey("Lin")` — `wrongReceiver`; valid in: kotlin. Read-only Maps allow key lookup.
- **b** `writable["Lin"] = 80` — `wrongReceiver`; valid in: kotlin. MutableMap supports indexed assignment.
- **c · correct** `readOnly["Lin"] = 80` — `correct`; valid in: none. mapOf returns a read-only Map, which cannot be updated.
- **d** `"Ada" in readOnly` — `otherLanguageTwin`; valid in: kotlin. Kotlin Map membership checks keys.

**Remember:** Read-only Map permits lookup; use mutableMapOf for assignment.

**Answer card reference rows:**
- **kotlin:** Set or Map · `setOf(...) / mapOf(...)` · returns `Set<T> / Map<K, V>` · example `val scores = mapOf("Ada" to 95)`
- **java:** Set or Map · `Set.of(...) / Map.of(...)` · returns `Set<T> / Map<K, V>` · example `var scores = Map.of("Ada", 95);`

### 4. Java · Create collections

- **ID:** `syntax:collections:create-collections:java:04`
- **Type:** chooseTool
- **Difficulty:** tricky
- **Trap round:** Yes

**Question:** Java: which declaration creates an empty mutable List<String> named names?

**Options:**
- **a · correct** `List<String> names = new ArrayList<>();` — `correct`; valid in: java. ArrayList is mutable and can be referenced as a List.
- **b** `val names = mutableListOf<String>()` — `otherLanguageTwin`; valid in: kotlin. This Kotlin declaration creates a mutable list.
- **c** `List<String> names = List.of();` — `semanticTrap`; valid in: none. List.of creates an unmodifiable list, not a mutable one.
- **d** `List<String> names = new List<>();` — `nearMiss`; valid in: none. List is an interface and cannot be instantiated.

**Remember:** ArrayList is the mutable implementation; List.of is unmodifiable.

**Answer card reference rows:**
- **kotlin:** Mutable List · `mutableListOf(values)` · returns `MutableList<T>` · example `val names = mutableListOf("Ada", "Lin")`
- **java:** Mutable List · `new ArrayList<>(values)` · returns `ArrayList<T>` · example `var names = new ArrayList<>(List.of("Ada", "Lin"));`
- **kotlin:** Set or Map · `setOf(...) / mapOf(...)` · returns `Set<T> / Map<K, V>` · example `val scores = mapOf("Ada" to 95)`
- **java:** Set or Map · `Set.of(...) / Map.of(...)` · returns `Set<T> / Map<K, V>` · example `var scores = Map.of("Ada", 95);`

### 5. Kotlin · Add or remove an item

- **ID:** `syntax:collections:add-remove:kotlin:01`
- **Type:** predict
- **Difficulty:** easy
- **Trap round:** No

**Question:** What list remains after this call?

**kotlin snippet:**

```kotlin
val names = mutableListOf("Ada", "Lin")
names.remove("Sam")
println(names)
```

**Options:**
- **a · correct** `[Ada, Lin]` — `correct`; valid in: not applicable. No matching element was removed, so the list is unchanged.
- **b** `[Ada]` — `semanticTrap`; valid in: not applicable. remove(value) does not remove by numeric position or arbitrary fallback.
- **c** `Compile error: remove returns Unit` — `nearMiss`; valid in: not applicable. The return value may be ignored; the call itself compiles.
- **d** `Runtime error: IndexOutOfBoundsException` — `nearMiss`; valid in: not applicable. Removing a missing value does not index the list.

**Remember:** remove(value) searches for that value; it is not an index operation.

**Answer card reference rows:**
- **kotlin:** Remove from collection · `items.remove(value)` · returns `Boolean` · example `names.remove("Lin")`
- **java:** Remove from collection · `items.remove(value)` · returns `boolean` · example `names.remove("Lin");`

### 6. Java · Add or remove an item

- **ID:** `syntax:collections:add-remove:java:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Java: which call removes the String "Lin" from List<String> names?

**Options:**
- **a · correct** `names.remove("Lin")` — `correct`; valid in: java. This selects remove(Object) and removes the matching value.
- **b** `names.removeAt("Lin")` — `otherLanguageTwin`; valid in: kotlin. Kotlin removeAt accepts an integer index, not a value.
- **c** `names.remove(1)` — `wrongReceiver`; valid in: none. On a List<String>, this argument is not a String value.
- **d** `names.delete("Lin")` — `nearMiss`; valid in: none. Java List has remove, not delete.

**Remember:** Java List remove(Object) removes a value; remove(int) removes an index.

**Answer card reference rows:**
- **kotlin:** Remove from collection · `items.remove(value)` · returns `Boolean` · example `names.remove("Lin")`
- **java:** Remove from collection · `items.remove(value)` · returns `boolean` · example `names.remove("Lin");`

### 7. Kotlin · Add or remove an item

- **ID:** `syntax:collections:add-remove:kotlin:03`
- **Type:** spotBug
- **Difficulty:** medium
- **Trap round:** No

**Question:** Which call cannot add a value to this Kotlin collection?

**kotlin snippet:**

```kotlin
val fixed = listOf(1, 2)
val editable = mutableListOf(1, 2)
```

**Options:**
- **a** `editable.add(3)` — `wrongReceiver`; valid in: kotlin. MutableList exposes add.
- **b** `editable.remove(2)` — `wrongReceiver`; valid in: kotlin. MutableList can remove by value.
- **c · correct** `fixed.add(3)` — `correct`; valid in: none. listOf returns read-only List, which has no add method.
- **d** `editable.add(0, 3)` — `semanticTrap`; valid in: kotlin. This inserts at index 0 instead of appending to the end.

**Remember:** Mutation depends on the receiver type, not whether its variable uses val.

**Answer card reference rows:**
- **kotlin:** Add to mutable collection · `items.add(value)` · returns `Boolean` · example `names.add("Sam")`
- **java:** Add to collection · `items.add(value)` · returns `boolean` · example `names.add("Sam");`

### 8. Java · Add or remove an item

- **ID:** `syntax:collections:add-remove:java:04`
- **Type:** chooseTool
- **Difficulty:** tricky
- **Trap round:** Yes

**Question:** Java: remove the value 1, not index 1, from List<Integer> numbers.

**Options:**
- **a · correct** `numbers.remove(Integer.valueOf(1))` — `correct`; valid in: java. Boxing selects remove(Object), which searches for the value.
- **b** `numbers.removeAt(1)` — `otherLanguageTwin`; valid in: kotlin. Kotlin uses removeAt(index) for indexed removal.
- **c** `numbers.remove(1)` — `semanticTrap`; valid in: none. Java selects remove(int), so this removes index 1.
- **d** `numbers.delete(1)` — `nearMiss`; valid in: none. Java List has no delete method.

**Remember:** For List<Integer>, remove(1) selects the index overload; box to remove the value.

**Answer card reference rows:**
- **kotlin:** Remove from collection · `items.remove(value)` · returns `Boolean` · example `names.remove("Lin")`
- **java:** Remove from collection · `items.remove(value)` · returns `boolean` · example `names.remove("Lin");`

### 9. Java · Check whether a value exists

- **ID:** `syntax:collections:membership:java:01`
- **Type:** predict
- **Difficulty:** easy
- **Trap round:** No

**Question:** Does this print true or false?

**java snippet:**

```java
Map<String, Integer> scores = Map.of("Ada", 95);
System.out.println(scores.containsKey("Ada"));
```

**Options:**
- **a · correct** `true` — `correct`; valid in: not applicable. containsKey checks whether the key "Ada" exists.
- **b** `false` — `semanticTrap`; valid in: not applicable. The value type does not affect a key lookup.
- **c** `Compile error: Map has no containsKey` — `otherLanguageTwin`; valid in: not applicable. Java Map defines containsKey; Kotlin commonly uses key in map.
- **d** `The result depends on whether 95 is a key` — `nearMiss`; valid in: not applicable. Key membership does not test the mapped value.

**Remember:** Map key lookup and value lookup are separate questions.

**Answer card reference rows:**
- **kotlin:** Map key · `key in map` · returns `Boolean` · example `"Ada" in scores`
- **java:** Map key · `map.containsKey(key)` · returns `boolean` · example `scores.containsKey("Ada")`

### 10. Kotlin · Check whether a value exists

- **ID:** `syntax:collections:membership:kotlin:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** Yes

**Question:** Kotlin: what is the most idiomatic way to check whether "Ada" is a key in scores?

**Options:**
- **a · correct** `"Ada" in scores` — `correct`; valid in: kotlin. Kotlin Map membership checks keys.
- **b** `scores.containsKey("Ada")` — `otherLanguageTwin`; valid in: java, kotlin. This Java-style method also works but is less idiomatic than in.
- **c** `"Ada" in scores.values` — `wrongReceiver`; valid in: none. values contains mapped values, not keys.
- **d** `scores.hasKey("Ada")` — `nearMiss`; valid in: none. Map has no hasKey member.

**Remember:** Kotlin `key in map` checks keys; use map.values when asking about values.

**Answer card reference rows:**
- **kotlin:** Map key · `key in map` · returns `Boolean` · example `"Ada" in scores`
- **java:** Map key · `map.containsKey(key)` · returns `boolean` · example `scores.containsKey("Ada")`

### 11. Kotlin · Check whether a value exists

- **ID:** `syntax:collections:membership:kotlin:03`
- **Type:** spotBug
- **Difficulty:** easy
- **Trap round:** No

**Question:** Which membership check fails to compile for Map<String, Int> scores?

**kotlin snippet:**

```kotlin
val scores = mapOf("Ada" to 95)
val key = "Ada"
```

**Options:**
- **a** `key in scores` — `wrongReceiver`; valid in: kotlin. Map membership checks keys.
- **b** `95 in scores.values` — `wrongReceiver`; valid in: kotlin. Map values can be checked with contains/in.
- **c · correct** `key in scores.values` — `correct`; valid in: none. A String cannot be tested against a Collection<Int>.
- **d** `scores.containsKey(key)` — `otherLanguageTwin`; valid in: kotlin. The explicit containsKey form is available in Kotlin too.

**Remember:** Check the collection type: keys are String here, values are Int.

**Answer card reference rows:**
- **kotlin:** List or Set value · `value in items` · returns `Boolean` · example `"Ada" in names`
- **java:** List or Set value · `items.contains(value)` · returns `boolean` · example `names.contains("Ada")`
- **kotlin:** Map key · `key in map` · returns `Boolean` · example `"Ada" in scores`
- **java:** Map key · `map.containsKey(key)` · returns `boolean` · example `scores.containsKey("Ada")`

### 12. Java · Check whether a value exists

- **ID:** `syntax:collections:membership:java:04`
- **Type:** translate
- **Difficulty:** tricky
- **Trap round:** Yes

**Question:** Translate this Kotlin key check to Java: "Ada" in scores.

**kotlin snippet:**

```kotlin
val present = "Ada" in scores
```

**Options:**
- **a · correct** `scores.containsKey("Ada")` — `correct`; valid in: java. Java Map uses containsKey for key membership.
- **b** `"Ada" in scores` — `otherLanguageTwin`; valid in: kotlin. The in operator is Kotlin syntax.
- **c** `scores.containsValue("Ada")` — `wrongReceiver`; valid in: none. This checks values, and the map values are not Strings.
- **d** `scores.has("Ada")` — `nearMiss`; valid in: none. Java Map has no has method.

**Remember:** Translate Kotlin Map `key in map` to Java Map `containsKey(key)`.

**Answer card reference rows:**
- **kotlin:** Map key · `key in map` · returns `Boolean` · example `"Ada" in scores`
- **java:** Map key · `map.containsKey(key)` · returns `boolean` · example `scores.containsKey("Ada")`

### 13. Kotlin · Read or update a map value

- **ID:** `syntax:collections:map-lookup:kotlin:01`
- **Type:** predict
- **Difficulty:** easy
- **Trap round:** No

**Question:** What does this print when "Lin" is not present?

**kotlin snippet:**

```kotlin
val scores = mapOf("Ada" to 95)
println(scores["Lin"])
```

**Options:**
- **a · correct** `null` — `correct`; valid in: not applicable. Kotlin map indexing returns null for a missing key.
- **b** `0` — `semanticTrap`; valid in: not applicable. A missing value is not replaced with a numeric default automatically.
- **c** `NoSuchElementException` — `semanticTrap`; valid in: not applicable. getValue throws when a key is missing; indexed lookup returns null.
- **d** `Compile error: Java requires get("Lin")` — `otherLanguageTwin`; valid in: not applicable. Java uses get(key); Kotlin indexed lookup is valid.

**Remember:** Kotlin map[key] is nullable when the key may be absent.

**Answer card reference rows:**
- **kotlin:** Read value · `map[key]` · returns `V?` · example `scores["Ada"]`
- **java:** Read value · `map.get(key)` · returns `V` · example `scores.get("Ada")`

### 14. Java · Read or update a map value

- **ID:** `syntax:collections:map-lookup:java:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Java: read key "Lin" from Map<String, Integer> scores.

**Options:**
- **a · correct** `scores.get("Lin")` — `correct`; valid in: java. Map.get returns the value or null when the key is absent.
- **b** `scores["Lin"]` — `otherLanguageTwin`; valid in: kotlin. Bracket lookup is Kotlin Map syntax.
- **c** `scores.put("Lin", 0)` — `wrongReceiver`; valid in: none. put changes the map instead of simply reading it.
- **d** `scores.value("Lin")` — `nearMiss`; valid in: none. Map has no value(key) method.

**Remember:** Java Map.get reads; put updates. A missing key may produce null.

**Answer card reference rows:**
- **kotlin:** Read value · `map[key]` · returns `V?` · example `scores["Ada"]`
- **java:** Read value · `map.get(key)` · returns `V` · example `scores.get("Ada")`

### 15. Java · Read or update a map value

- **ID:** `syntax:collections:map-lookup:java:03`
- **Type:** spotBug
- **Difficulty:** easy
- **Trap round:** No

**Question:** Which expression is invalid Java syntax for reading a Map value?

**java snippet:**

```java
Map<String, Integer> scores = Map.of("Ada", 95);
```

**Options:**
- **a** `scores.get("Ada")` — `wrongReceiver`; valid in: java. Java Map uses get(key) to read a value.
- **b** `scores.getOrDefault("Lin", 0)` — `wrongReceiver`; valid in: java. Java Map supports a fallback value with getOrDefault.
- **c · correct** `scores["Ada"]` — `correct`; valid in: none. Java does not support bracket indexing on a Map.
- **d** `scores.containsKey("Ada")` — `otherLanguageTwin`; valid in: java. Java Map provides containsKey for key checks.

**Remember:** Map bracket notation is Kotlin; Java reads with get(key).

**Answer card reference rows:**
- **kotlin:** Read value · `map[key]` · returns `V?` · example `scores["Ada"]`
- **java:** Read value · `map.get(key)` · returns `V` · example `scores.get("Ada")`

### 16. Kotlin · Read or update a map value

- **ID:** `syntax:collections:map-lookup:kotlin:04`
- **Type:** translate
- **Difficulty:** tricky
- **Trap round:** Yes

**Question:** Translate Java scores.get("Ada") into the most idiomatic Kotlin lookup.

**java snippet:**

```java
Integer score = scores.get("Ada");
```

**Options:**
- **a · correct** `scores["Ada"]` — `correct`; valid in: kotlin. Kotlin Map supports indexed lookup by key.
- **b** `scores.get("Ada")` — `otherLanguageTwin`; valid in: java, kotlin. This Java-style method also works through Kotlin Map interop.
- **c** `scores.set("Ada", 0)` — `wrongReceiver`; valid in: none. set updates a mutable map instead of reading this value.
- **d** `scores.getValue("Ada")` — `nearMiss`; valid in: none. getValue is not the reference row’s nullable lookup form.

**Remember:** Kotlin `map[key]` reads and may return null; assignment is a separate operation.

**Answer card reference rows:**
- **kotlin:** Read value · `map[key]` · returns `V?` · example `scores["Ada"]`
- **java:** Read value · `map.get(key)` · returns `V` · example `scores.get("Ada")`

### 17. Java · Filter, map, or sort

- **ID:** `syntax:collections:transform-collections:java:01`
- **Type:** predict
- **Difficulty:** easy
- **Trap round:** No

**Question:** How many values are counted after filtering positive numbers?

**java snippet:**

```java
var numbers = List.of(-2, 0, 3, 5);
long count = numbers.stream().filter(n -> n > 0).count();
```

**Options:**
- **a · correct** `2` — `correct`; valid in: not applicable. Only 3 and 5 satisfy n > 0.
- **b** `3` — `semanticTrap`; valid in: not applicable. Zero is not greater than zero.
- **c** `Compile error: filter returns a List` — `otherLanguageTwin`; valid in: not applicable. Java filter returns a Stream; count is a terminal operation.
- **d** `4` — `nearMiss`; valid in: not applicable. The filter excludes the negative and zero values.

**Remember:** A Java stream filter keeps matching values; count() consumes the stream.

**Answer card reference rows:**
- **kotlin:** Filter values · `items.filter { predicate }` · returns `List<T>` · example `numbers.filter { it > 0 }`
- **java:** Filter values · `items.stream().filter(predicate).toList()` · returns `List<T>` · example `numbers.stream().filter(n -> n > 0).toList()`

### 18. Kotlin · Filter, map, or sort

- **ID:** `syntax:collections:transform-collections:kotlin:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Kotlin: return a new List containing only positive numbers.

**Options:**
- **a · correct** `numbers.filter { it > 0 }` — `correct`; valid in: kotlin. Kotlin filter returns a List directly.
- **b** `numbers.stream().filter(n -> n > 0).toList()` — `otherLanguageTwin`; valid in: java. This is the Java Stream pipeline form.
- **c** `numbers.sorted()` — `wrongReceiver`; valid in: none. sorted orders every value; it does not filter negatives.
- **d** `numbers.filter(n => n > 0)` — `nearMiss`; valid in: none. Kotlin uses a lambda arrow, not JavaScript’s =>.

**Remember:** Kotlin filter returns a List; Java stream filter needs a terminal step for a List.

**Answer card reference rows:**
- **kotlin:** Filter values · `items.filter { predicate }` · returns `List<T>` · example `numbers.filter { it > 0 }`
- **java:** Filter values · `items.stream().filter(predicate).toList()` · returns `List<T>` · example `numbers.stream().filter(n -> n > 0).toList()`

### 19. Kotlin · Filter, map, or sort

- **ID:** `syntax:collections:transform-collections:kotlin:03`
- **Type:** spotBug
- **Difficulty:** easy
- **Trap round:** No

**Question:** Which expression is not valid Kotlin collection-transform syntax?

**kotlin snippet:**

```kotlin
val numbers = listOf(3, -1, 2)
```

**Options:**
- **a** `numbers.filter { it > 0 }` — `wrongReceiver`; valid in: kotlin. Kotlin filter takes a predicate lambda.
- **b** `numbers.map { it * 2 }` — `wrongReceiver`; valid in: kotlin. Kotlin map transforms each element.
- **c · correct** `numbers.filter(n -> n > 0)` — `correct`; valid in: none. The Java lambda arrow is invalid in Kotlin.
- **d** `numbers.sorted()` — `otherLanguageTwin`; valid in: kotlin. Kotlin sorted returns a sorted copy.

**Remember:** Kotlin lambdas use `{ parameter -> expression }`, not Java’s `->` inside parentheses.

**Answer card reference rows:**
- **kotlin:** Filter values · `items.filter { predicate }` · returns `List<T>` · example `numbers.filter { it > 0 }`
- **java:** Filter values · `items.stream().filter(predicate).toList()` · returns `List<T>` · example `numbers.stream().filter(n -> n > 0).toList()`
- **kotlin:** Transform values · `items.map { transform }` · returns `List<R>` · example `numbers.map { it * 2 }`
- **java:** Transform values · `items.stream().map(transform).toList()` · returns `List<R>` · example `numbers.stream().map(n -> n * 2).toList()`
- **kotlin:** Sort values · `items.sorted()` · returns `List<T>` · example `numbers.sorted()`
- **java:** Sort values · `items.stream().sorted().toList()` · returns `List<T>` · example `numbers.stream().sorted().toList()`

### 20. Java · Filter, map, or sort

- **ID:** `syntax:collections:transform-collections:java:04`
- **Type:** translate
- **Difficulty:** tricky
- **Trap round:** Yes

**Question:** Translate Kotlin numbers.sorted() into Java and return a List.

**kotlin snippet:**

```kotlin
val ordered = numbers.sorted()
```

**Options:**
- **a · correct** `numbers.stream().sorted().toList()` — `correct`; valid in: java. Java streams need a terminal operation to materialize a List.
- **b** `numbers.sorted()` — `otherLanguageTwin`; valid in: kotlin. This is Kotlin’s collection extension.
- **c** `numbers.sort()` — `wrongReceiver`; valid in: none. List.sort mutates the receiver and does not return a new List.
- **d** `numbers.stream().sort().toList()` — `nearMiss`; valid in: none. Stream uses sorted(), not sort().

**Remember:** Java Stream.sorted is still a Stream until toList() is called.

**Answer card reference rows:**
- **kotlin:** Sort values · `items.sorted()` · returns `List<T>` · example `numbers.sorted()`
- **java:** Sort values · `items.stream().sorted().toList()` · returns `List<T>` · example `numbers.stream().sorted().toList()`

### 21. Kotlin · Lists: Create read-only and mutable lists

- **ID:** `syntax:collections:list-creation:kotlin:01`
- **Type:** predict
- **Difficulty:** easy
- **Trap round:** Yes

**Question:** What size is printed after appending one name?

**kotlin snippet:**

```kotlin
val names = mutableListOf("Ada")
names.add("Sam")
println(names.size)
```

**Options:**
- **a · correct** `2` — `correct`; valid in: not applicable. mutableListOf supports add, so the list now has two elements.
- **b** `1` — `semanticTrap`; valid in: not applicable. This would be true only if the list were not changed.
- **c** `Compile error: val cannot be changed` — `nearMiss`; valid in: not applicable. val prevents reassignment of the variable, not mutation of its mutable list.
- **d** `UnsupportedOperationException` — `otherLanguageTwin`; valid in: not applicable. That is a Java List.of mutation failure, not mutableListOf.

**Remember:** val fixes the reference; mutableListOf still allows list mutations.

**Answer card reference rows:**
- **kotlin:** Mutable List · `mutableListOf(values)` · returns `MutableList<T>` · example `val names = mutableListOf("Ada", "Lin")`
- **java:** Mutable List · `new ArrayList<>(values)` · returns `ArrayList<T>` · example `var names = new ArrayList<>(List.of("Ada", "Lin"));`

### 22. Java · Lists: Create read-only and mutable lists

- **ID:** `syntax:collections:list-creation:java:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Java: create an empty mutable List<String> named names.

**Options:**
- **a · correct** `new ArrayList<>()` — `correct`; valid in: java. An empty ArrayList is mutable and can be assigned to List<String>.
- **b** `mutableListOf<String>()` — `otherLanguageTwin`; valid in: kotlin. This is Kotlin syntax for an empty mutable list.
- **c** `List.of()` — `wrongReceiver`; valid in: none. List.of is unmodifiable, not mutable.
- **d** `ArrayList.of()` — `nearMiss`; valid in: none. ArrayList does not provide a static of factory.

**Remember:** Java empty mutable List: new ArrayList<>(); Kotlin: mutableListOf<T>().

**Answer card reference rows:**
- **kotlin:** Empty mutable List · `mutableListOf<T>()` · returns `MutableList<T>` · example `val names = mutableListOf<String>()`
- **java:** Empty mutable List · `new ArrayList<>()` · returns `ArrayList<T>` · example `List<String> names = new ArrayList<>();`

### 23. Java · Lists: Create read-only and mutable lists

- **ID:** `syntax:collections:list-creation:java:03`
- **Type:** spotBug
- **Difficulty:** easy
- **Trap round:** No

**Question:** Which expression is not a valid Java way to create a mutable list?

**java snippet:**

```java
List<String> names = new ArrayList<>();
```

**Options:**
- **a** `new ArrayList<>(List.of("Ada"))` — `wrongReceiver`; valid in: java. This copies immutable factory values into a mutable ArrayList.
- **b** `new ArrayList<>()` — `wrongReceiver`; valid in: java. This constructs an empty mutable ArrayList.
- **c · correct** `ArrayList.of("Ada")` — `correct`; valid in: none. ArrayList has no static of method.
- **d** `List.of("Ada")` — `otherLanguageTwin`; valid in: java. Java List.of is valid, but its result is unmodifiable.

**Remember:** The interface List has of(); the mutable implementation ArrayList uses a constructor.

**Answer card reference rows:**
- **kotlin:** Mutable List · `mutableListOf(values)` · returns `MutableList<T>` · example `val names = mutableListOf("Ada", "Lin")`
- **java:** Mutable List · `new ArrayList<>(values)` · returns `ArrayList<T>` · example `var names = new ArrayList<>(List.of("Ada", "Lin"));`
- **kotlin:** Empty mutable List · `mutableListOf<T>()` · returns `MutableList<T>` · example `val names = mutableListOf<String>()`
- **java:** Empty mutable List · `new ArrayList<>()` · returns `ArrayList<T>` · example `List<String> names = new ArrayList<>();`

### 24. Kotlin · Lists: Create read-only and mutable lists

- **ID:** `syntax:collections:list-creation:kotlin:04`
- **Type:** translate
- **Difficulty:** tricky
- **Trap round:** Yes

**Question:** Translate Java List.of("Ada", "Lin") to Kotlin read-only List construction.

**java snippet:**

```java
var names = List.of("Ada", "Lin");
```

**Options:**
- **a · correct** `listOf("Ada", "Lin")` — `correct`; valid in: kotlin. Kotlin listOf creates a read-only List interface value.
- **b** `List.of("Ada", "Lin")` — `otherLanguageTwin`; valid in: java. This is the Java factory call.
- **c** `mutableListOf("Ada", "Lin")` — `wrongReceiver`; valid in: none. This is mutable, unlike the requested read-only List construction.
- **d** `readOnlyList("Ada", "Lin")` — `nearMiss`; valid in: none. Kotlin has no readOnlyList factory.

**Remember:** Kotlin listOf is read-only through its type; Java List.of is unmodifiable.

**Answer card reference rows:**
- **kotlin:** Read-only List · `listOf(values)` · returns `List<T>` · example `val names = listOf("Ada", "Lin")`
- **java:** Unmodifiable List · `List.of(values)` · returns `List<T>` · example `var names = List.of("Ada", "Lin");`

### 25. Java · Lists: Read and update items

- **ID:** `syntax:collections:list-access:java:01`
- **Type:** predict
- **Difficulty:** easy
- **Trap round:** No

**Question:** What value is printed by this indexed read?

**java snippet:**

```java
var names = List.of("Ada", "Lin");
System.out.println(names.get(1));
```

**Options:**
- **a · correct** `Lin` — `correct`; valid in: not applicable. List indexes start at zero, making index 1 the second value.
- **b** `Ada` — `semanticTrap`; valid in: not applicable. Index 0, not 1, is the first value.
- **c** `null` — `nearMiss`; valid in: not applicable. The requested index exists in this two-element list.
- **d** `Compile error: use names[1]` — `otherLanguageTwin`; valid in: not applicable. Java List uses get(index); brackets are Kotlin operator syntax.

**Remember:** Java List reads with get(index); Kotlin can use list[index].

**Answer card reference rows:**
- **kotlin:** Read by index · `list[index]` · returns `T` · example `names[0]`
- **java:** Read by index · `list.get(index)` · returns `T` · example `names.get(0)`

### 26. Kotlin · Lists: Read and update items

- **ID:** `syntax:collections:list-access:kotlin:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** Yes

**Question:** Kotlin: read index safely and get null when it is outside the list.

**Options:**
- **a · correct** `names.getOrNull(index)` — `correct`; valid in: kotlin. getOrNull returns null when the index is invalid.
- **b** `index < names.size() ? names.get(index) : null` — `otherLanguageTwin`; valid in: java. This conditional guard is the Java-style approach.
- **c** `names[index]` — `semanticTrap`; valid in: none. This compiles but throws for an out-of-range index.
- **d** `names.safeGet(index)` — `nearMiss`; valid in: none. Kotlin List has getOrNull, not safeGet.

**Remember:** Kotlin getOrNull is safe; bracket access still throws for an invalid index.

**Answer card reference rows:**
- **kotlin:** Read safely by index · `list.getOrNull(index)` · returns `T?` · example `names.getOrNull(5)`
- **java:** Read safely by index · `index < list.size() ? list.get(index) : null` · returns `T?` · example `int i = 5; String name = i < names.size() ? names.get(i) : null;`

### 27. Kotlin · Lists: Read and update items

- **ID:** `syntax:collections:list-access:kotlin:03`
- **Type:** chooseTool
- **Difficulty:** easy
- **Trap round:** No

**Question:** Kotlin: choose the most idiomatic way to replace names[0] with "Sam".

**Options:**
- **a · correct** `names[0] = "Sam"` — `correct`; valid in: kotlin. Kotlin MutableList supports indexed assignment.
- **b** `names.set(0, "Sam")` — `otherLanguageTwin`; valid in: java, kotlin. This Java-style call also works in Kotlin, but indexed assignment is idiomatic.
- **c** `names[0] == "Sam"` — `semanticTrap`; valid in: none. This compares the current item; it does not replace it.
- **d** `names.replaceAt(0, "Sam")` — `nearMiss`; valid in: none. MutableList has no replaceAt method.

**Remember:** Kotlin MutableList supports indexed assignment; read-only List does not.

**Answer card reference rows:**
- **kotlin:** Replace at index · `list[index] = value` · returns `Unit (assignment)` · example `names[0] = "Sam"`
- **java:** Replace at index · `list.set(index, value)` · returns `T (previous value)` · example `names.set(0, "Sam");`

### 28. Java · Lists: Read and update items

- **ID:** `syntax:collections:list-access:java:04`
- **Type:** translate
- **Difficulty:** tricky
- **Trap round:** Yes

**Question:** Translate Kotlin names.getOrNull(index) to a guarded Java read.

**kotlin snippet:**

```kotlin
val name = names.getOrNull(index)
```

**Options:**
- **a · correct** `index < names.size() ? names.get(index) : null` — `correct`; valid in: java. The bounds check prevents get from receiving an invalid index.
- **b** `names.getOrNull(index)` — `otherLanguageTwin`; valid in: kotlin. getOrNull is a Kotlin extension, not a Java List method.
- **c** `names.get(5)` — `semanticTrap`; valid in: none. This compiles but throws when index 5 is outside the list.
- **d** `names[index] ?: null` — `nearMiss`; valid in: none. Java does not use Kotlin indexing or Elvis syntax.

**Remember:** Java needs an explicit size guard; Kotlin offers getOrNull(index).

**Answer card reference rows:**
- **kotlin:** Read safely by index · `list.getOrNull(index)` · returns `T?` · example `names.getOrNull(5)`
- **java:** Read safely by index · `index < list.size() ? list.get(index) : null` · returns `T?` · example `int i = 5; String name = i < names.size() ? names.get(i) : null;`

### 29. Kotlin · Lists: Find items

- **ID:** `syntax:collections:list-search:kotlin:01`
- **Type:** predict
- **Difficulty:** easy
- **Trap round:** Yes

**Question:** Which name is returned by firstOrNull?

**kotlin snippet:**

```kotlin
val names = listOf("Lin", "Ada", "Amy")
println(names.firstOrNull { it.startsWith("A") })
```

**Options:**
- **a · correct** `Ada` — `correct`; valid in: not applicable. firstOrNull returns the first matching element in iteration order.
- **b** `Amy` — `semanticTrap`; valid in: not applicable. Amy also matches, but Ada appears first.
- **c** `Lin` — `nearMiss`; valid in: not applicable. Lin does not satisfy startsWith("A").
- **d** `Compile error: use findFirst()` — `otherLanguageTwin`; valid in: not applicable. findFirst is a Java Stream operation, not Kotlin List search.

**Remember:** firstOrNull returns the first match, not every match or the last one.

**Answer card reference rows:**
- **kotlin:** Find first matching item · `list.firstOrNull { predicate }` · returns `T?` · example `names.firstOrNull { it.startsWith("A") }`
- **java:** Find first matching item · `list.stream().filter(predicate).findFirst()` · returns `Optional<T>` · example `names.stream().filter(name -> name.startsWith("A")).findFirst()`

### 30. Java · Lists: Find items

- **ID:** `syntax:collections:list-search:java:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Java: get the first name starting with A as an Optional.

**Options:**
- **a · correct** `names.stream().filter(n -> n.startsWith("A")).findFirst()` — `correct`; valid in: java. The stream filter narrows values and findFirst returns Optional.
- **b** `names.firstOrNull { it.startsWith("A") }` — `otherLanguageTwin`; valid in: kotlin. This is Kotlin collection syntax.
- **c** `names.indexOf("A")` — `wrongReceiver`; valid in: none. indexOf searches for the exact value "A", not a predicate.
- **d** `names.stream().first(n -> n.startsWith("A"))` — `nearMiss`; valid in: none. Java Stream has findFirst, not first(predicate).

**Remember:** Java predicate search: stream → filter → findFirst; the result is Optional.

**Answer card reference rows:**
- **kotlin:** Find first matching item · `list.firstOrNull { predicate }` · returns `T?` · example `names.firstOrNull { it.startsWith("A") }`
- **java:** Find first matching item · `list.stream().filter(predicate).findFirst()` · returns `Optional<T>` · example `names.stream().filter(name -> name.startsWith("A")).findFirst()`

### 31. Java · Lists: Find items

- **ID:** `syntax:collections:list-search:java:03`
- **Type:** spotBug
- **Difficulty:** easy
- **Trap round:** No

**Question:** Which search call is not part of Java List or Stream APIs?

**java snippet:**

```java
List<String> names = List.of("Ada", "Lin");
```

**Options:**
- **a** `names.contains("Ada")` — `wrongReceiver`; valid in: java. Java List can check for an exact value.
- **b** `names.indexOf("Ada")` — `wrongReceiver`; valid in: java. Java List can return the index of an exact value.
- **c · correct** `names.firstOrNull(n -> n.startsWith("A"))` — `correct`; valid in: none. firstOrNull is Kotlin syntax, not a Java method.
- **d** `names.stream().filter(n -> n.startsWith("A")).findFirst()` — `otherLanguageTwin`; valid in: java. This is a Java Stream search pipeline.

**Remember:** Kotlin has firstOrNull; Java Stream uses filter(...).findFirst().

**Answer card reference rows:**
- **kotlin:** Find first matching item · `list.firstOrNull { predicate }` · returns `T?` · example `names.firstOrNull { it.startsWith("A") }`
- **java:** Find first matching item · `list.stream().filter(predicate).findFirst()` · returns `Optional<T>` · example `names.stream().filter(name -> name.startsWith("A")).findFirst()`

### 32. Kotlin · Lists: Find items

- **ID:** `syntax:collections:list-search:kotlin:04`
- **Type:** translate
- **Difficulty:** tricky
- **Trap round:** Yes

**Question:** Translate Java’s first-match stream search to Kotlin List syntax.

**java snippet:**

```java
names.stream().filter(n -> n.startsWith("A")).findFirst()
```

**Options:**
- **a · correct** `names.firstOrNull { it.startsWith("A") }` — `correct`; valid in: kotlin. Kotlin firstOrNull returns the first matching value or null.
- **b** `names.stream().filter(n -> n.startsWith("A")).findFirst()` — `otherLanguageTwin`; valid in: java. This is the Java Stream expression from the prompt.
- **c** `names.indexOf("A")` — `wrongReceiver`; valid in: none. This searches for the exact String "A", not a prefix.
- **d** `names.first { it == "A" }` — `nearMiss`; valid in: none. This changes the predicate and throws if no exact match exists.

**Remember:** Kotlin firstOrNull is safe when no match exists; Java findFirst returns Optional.

**Answer card reference rows:**
- **kotlin:** Find first matching item · `list.firstOrNull { predicate }` · returns `T?` · example `names.firstOrNull { it.startsWith("A") }`
- **java:** Find first matching item · `list.stream().filter(predicate).findFirst()` · returns `Optional<T>` · example `names.stream().filter(name -> name.startsWith("A")).findFirst()`

### 33. Java · Lists: Add and remove items

- **ID:** `syntax:collections:list-modify:java:01`
- **Type:** predict
- **Difficulty:** easy
- **Trap round:** Yes

**Question:** What list remains after remove(1) on this List<Integer>?

**java snippet:**

```java
var numbers = new ArrayList<>(List.of(10, 20, 30));
numbers.remove(1);
System.out.println(numbers);
```

**Options:**
- **a · correct** `[10, 30]` — `correct`; valid in: not applicable. The int literal selects remove(int index), removing index 1.
- **b** `[10, 20, 30]` — `otherLanguageTwin`; valid in: not applicable. Kotlin remove(1) searches for the value 1 instead of an index.
- **c** `[20, 30]` — `semanticTrap`; valid in: not applicable. Index 1 is the second element; index 0 would remove 10.
- **d** `Compile error: remove needs Integer.valueOf(1)` — `nearMiss`; valid in: not applicable. Java List has a valid remove(int index) overload.

**Remember:** Java List<Integer>.remove(1) chooses the index overload for an int literal.

**Answer card reference rows:**
- **kotlin:** Remove by value · `list.remove(value)` · returns `Boolean` · example `names.remove("Lin")`
- **java:** Remove by value · `list.remove(value)` · returns `boolean` · example `names.remove("Lin");`
- **kotlin:** Remove and return by index · `list.removeAt(index)` · returns `T` · example `val removed = names.removeAt(0)`
- **java:** Remove and return by index · `list.remove(index)` · returns `T` · example `String removed = names.remove(0);`

### 34. Kotlin · Lists: Add and remove items

- **ID:** `syntax:collections:list-modify:kotlin:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** Yes

**Question:** Kotlin: remove and return the item at index 1 from MutableList<String> names.

**Options:**
- **a · correct** `names.removeAt(1)` — `correct`; valid in: kotlin. removeAt removes by index and returns the removed element.
- **b** `names.remove(1)` — `otherLanguageTwin`; valid in: java. Java List uses remove(int) for index; Kotlin remove(value) removes a value.
- **c** `names.remove("1")` — `wrongReceiver`; valid in: none. This searches for the String value "1", not position 1.
- **d** `names.deleteAt(1)` — `nearMiss`; valid in: none. Kotlin MutableList has removeAt, not deleteAt.

**Remember:** Kotlin separates remove(value) from removeAt(index).

**Answer card reference rows:**
- **kotlin:** Remove and return by index · `list.removeAt(index)` · returns `T` · example `val removed = names.removeAt(0)`
- **java:** Remove and return by index · `list.remove(index)` · returns `T` · example `String removed = names.remove(0);`

### 35. Kotlin · Lists: Add and remove items

- **ID:** `syntax:collections:list-modify:kotlin:03`
- **Type:** chooseTool
- **Difficulty:** easy
- **Trap round:** No

**Question:** Kotlin: insert "Sam" at index 0 of MutableList<String> names.

**Options:**
- **a · correct** `names.add(0, "Sam")` — `correct`; valid in: kotlin, java. The indexed overload inserts before the current item at index 0.
- **b** `names.add("Sam")` — `semanticTrap`; valid in: none. This appends at the end instead of inserting at index 0.
- **c** `names.set(0, "Sam")` — `wrongReceiver`; valid in: none. set replaces an existing item and does not insert one.
- **d** `names.insert(0, "Sam")` — `nearMiss`; valid in: none. MutableList uses add(index, value), not insert.

**Remember:** Kotlin MutableList.add(index, value) inserts before the current element at that index.

**Answer card reference rows:**
- **kotlin:** Insert at index · `list.add(index, value)` · returns `Unit` · example `names.add(0, "Sam")`
- **java:** Insert at index · `list.add(index, value)` · returns `void` · example `names.add(0, "Sam");`

### 36. Java · Lists: Add and remove items

- **ID:** `syntax:collections:list-modify:java:04`
- **Type:** translate
- **Difficulty:** tricky
- **Trap round:** Yes

**Question:** Translate Kotlin names.removeAt(0) to Java for List<String> names.

**kotlin snippet:**

```kotlin
val removed = names.removeAt(0)
```

**Options:**
- **a · correct** `names.remove(0)` — `correct`; valid in: java. On List<String>, Java remove(int) removes and returns the indexed item.
- **b** `names.removeAt(0)` — `otherLanguageTwin`; valid in: kotlin. removeAt is Kotlin List syntax.
- **c** `names.remove(Integer.valueOf(0))` — `wrongReceiver`; valid in: none. That asks Java to remove the value 0, not the item at index 0.
- **d** `names.delete(0)` — `nearMiss`; valid in: none. Java List has no delete method.

**Remember:** Kotlin says removeAt(index); Java overloads remove(index) and remove(value).

**Answer card reference rows:**
- **kotlin:** Remove and return by index · `list.removeAt(index)` · returns `T` · example `val removed = names.removeAt(0)`
- **java:** Remove and return by index · `list.remove(index)` · returns `T` · example `String removed = names.remove(0);`

### 37. Kotlin · Lists: Transform and join

- **ID:** `syntax:collections:list-operations:kotlin:01`
- **Type:** predict
- **Difficulty:** easy
- **Trap round:** No

**Question:** What does values contain after creating sorted?

**kotlin snippet:**

```kotlin
val values = mutableListOf(3, 1, 2)
val sorted = values.sorted()
println(values)
```

**Options:**
- **a · correct** `[3, 1, 2]` — `correct`; valid in: not applicable. sorted() returns a new sorted List and leaves values unchanged.
- **b** `[1, 2, 3]` — `semanticTrap`; valid in: not applicable. This would be the receiver after an in-place sort.
- **c** `Compile error: sorted requires a comparator` — `nearMiss`; valid in: not applicable. Comparable values can use sorted() without an explicit comparator.
- **d** `Changed in place: 1, 2, 3` — `otherLanguageTwin`; valid in: not applicable. Java List.sort mutates its receiver; Kotlin sorted returns a copy.

**Remember:** Kotlin sorted() returns a new list; Java List.sort mutates its receiver.

**Answer card reference rows:**
- **kotlin:** Remove duplicates · `list.distinct()` · returns `List<T>` · example `names.distinct()`
- **java:** Remove duplicates · `list.stream().distinct().toList()` · returns `List<T>` · example `names.stream().distinct().toList()`

### 38. Java · Lists: Transform and join

- **ID:** `syntax:collections:list-operations:java:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Java: join List<String> names with comma-space between values.

**Options:**
- **a · correct** `String.join(", ", names)` — `correct`; valid in: java. String.join accepts a delimiter followed by the values.
- **b** `names.joinToString(", ")` — `otherLanguageTwin`; valid in: kotlin. joinToString is Kotlin collection syntax.
- **c** `names.join(", ")` — `wrongReceiver`; valid in: none. Java List has no join method.
- **d** `String.concat(", ", names)` — `nearMiss`; valid in: none. String.concat accepts one String, not a delimiter and collection.

**Remember:** Java uses String.join(delimiter, values); Kotlin uses list.joinToString(delimiter).

**Answer card reference rows:**
- **kotlin:** Join as text · `list.joinToString(separator)` · returns `String` · example `names.joinToString(", ")`
- **java:** Join as text · `String.join(separator, list)` · returns `String` · example `String.join(", ", names)`

### 39. Kotlin · Lists: Transform and join

- **ID:** `syntax:collections:list-operations:kotlin:03`
- **Type:** chooseTool
- **Difficulty:** easy
- **Trap round:** No

**Question:** Kotlin: which expression maps each name to uppercase using the implicit lambda parameter?

**Options:**
- **a · correct** `names.map { it.uppercase() }` — `correct`; valid in: kotlin. map transforms each name; it is Kotlin's implicit lambda parameter.
- **b** `names.stream().map(String::toUpperCase).toList()` — `otherLanguageTwin`; valid in: java. This Java Stream chain maps each element to uppercase.
- **c** `names.filter { it.uppercase() }` — `wrongReceiver`; valid in: none. filter requires a Boolean predicate, not a transformed String.
- **d** `names.uppercase()` — `nearMiss`; valid in: none. uppercase applies to a String, not to the List itself.

**Remember:** Kotlin map transforms every element and returns a new List.

**Answer card reference rows:**
- **kotlin:** Transform items · `list.map { transform }` · returns `List<R>` · example `names.map { it.uppercase() }`
- **java:** Transform items · `list.stream().map(transform).toList()` · returns `List<R>` · example `names.stream().map(String::toUpperCase).toList()`

### 40. Kotlin · Lists: Transform and join

- **ID:** `syntax:collections:list-operations:kotlin:04`
- **Type:** translate
- **Difficulty:** tricky
- **Trap round:** Yes

**Question:** Translate Java String.join(", ", names) to the Kotlin List operation.

**java snippet:**

```java
String joined = String.join(", ", names);
```

**Options:**
- **a · correct** `names.joinToString(", ")` — `correct`; valid in: kotlin. Kotlin collection joinToString uses the separator as its argument.
- **b** `String.join(", ", names)` — `otherLanguageTwin`; valid in: java. This is the Java static method from the prompt.
- **c** `names.join(", ")` — `wrongReceiver`; valid in: none. Kotlin List has no join method.
- **d** `names.toString(", ")` — `nearMiss`; valid in: none. toString does not accept a separator argument.

**Remember:** Kotlin collection.joinToString(separator) returns one String.

**Answer card reference rows:**
- **kotlin:** Join as text · `list.joinToString(separator)` · returns `String` · example `names.joinToString(", ")`
- **java:** Join as text · `String.join(separator, list)` · returns `String` · example `String.join(", ", names)`

### 41. Java · Sets: Create read-only, mutable, and hash sets

- **ID:** `syntax:collections:set-creation:java:01`
- **Type:** predict
- **Difficulty:** easy
- **Trap round:** Yes

**Question:** What happens when this code adds another tag?

**java snippet:**

```java
var tags = Set.of("kotlin", "java");
tags.add("swift");
```

**Options:**
- **a · correct** `Compiles, then throws UnsupportedOperationException` — `correct`; valid in: not applicable. Set.of creates an unmodifiable Set whose add call fails at runtime.
- **b** `Compile error: Set has no add method` — `otherLanguageTwin`; valid in: not applicable. Kotlin setOf exposes a read-only Set without add at compile time.
- **c** `Compiles and tags gains "swift"` — `semanticTrap`; valid in: not applicable. Use a mutable HashSet if Java code needs to add values.
- **d** `Compiles; add returns false and does nothing` — `nearMiss`; valid in: not applicable. Unmodifiable Set mutation throws instead of quietly returning false.

**Remember:** Java Set.of rejects mutation at runtime; Kotlin setOf exposes a read-only type.

**Answer card reference rows:**
- **kotlin:** Read-only Set · `setOf(values)` · returns `Set<T>` · example `val tags = setOf("kotlin", "java")`
- **java:** Unmodifiable Set · `Set.of(values)` · returns `Set<T>` · example `var tags = Set.of("kotlin", "java");`
- **kotlin:** Mutable Set · `mutableSetOf(values)` · returns `MutableSet<T>` · example `val tags = mutableSetOf("kotlin", "java")`
- **java:** Mutable Set · `new HashSet<>(values)` · returns `HashSet<T>` · example `var tags = new HashSet<>(Set.of("kotlin", "java"));`

### 42. Kotlin · Sets: Create read-only, mutable, and hash sets

- **ID:** `syntax:collections:set-creation:kotlin:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Kotlin: create a mutable HashSet from the values "kotlin" and "java".

**Options:**
- **a · correct** `hashSetOf("kotlin", "java")` — `correct`; valid in: kotlin. hashSetOf creates a mutable HashSet.
- **b** `new HashSet<>(Set.of("kotlin", "java"))` — `otherLanguageTwin`; valid in: java. This constructor form is Java syntax.
- **c** `setOf("kotlin", "java")` — `wrongReceiver`; valid in: none. setOf returns a read-only Set, not the requested HashSet.
- **d** `hashSet("kotlin", "java")` — `nearMiss`; valid in: none. Kotlin factory name is hashSetOf.

**Remember:** Kotlin hashSetOf creates a mutable HashSet; setOf is read-only.

**Answer card reference rows:**
- **kotlin:** HashSet · `hashSetOf(values)` · returns `HashSet<T>` · example `val tags = hashSetOf("kotlin", "java")`
- **java:** Empty HashSet · `new HashSet<>()` · returns `HashSet<T>` · example `Set<String> tags = new HashSet<>();`

### 43. Kotlin · Sets: Create read-only, mutable, and hash sets

- **ID:** `syntax:collections:set-creation:kotlin:03`
- **Type:** spotBug
- **Difficulty:** easy
- **Trap round:** No

**Question:** Which line fails to compile when immutable is a Kotlin Set from setOf?

**kotlin snippet:**

```kotlin
val immutable = setOf("kotlin", "java")
val mutable = mutableSetOf("kotlin")
```

**Options:**
- **a** `immutable.contains("java")` — `wrongReceiver`; valid in: kotlin. A read-only Set supports lookup.
- **b** `mutable.add("java")` — `wrongReceiver`; valid in: kotlin. MutableSet supports add.
- **c · correct** `immutable.add("swift")` — `correct`; valid in: none. Set from setOf has no mutation method in its read-only type.
- **d** `mutable.remove("kotlin")` — `otherLanguageTwin`; valid in: kotlin. Kotlin MutableSet supports remove by value.

**Remember:** Set lookup works on either Set; add/remove need MutableSet.

**Answer card reference rows:**
- **kotlin:** Read-only Set · `setOf(values)` · returns `Set<T>` · example `val tags = setOf("kotlin", "java")`
- **java:** Unmodifiable Set · `Set.of(values)` · returns `Set<T>` · example `var tags = Set.of("kotlin", "java");`
- **kotlin:** Mutable Set · `mutableSetOf(values)` · returns `MutableSet<T>` · example `val tags = mutableSetOf("kotlin", "java")`
- **java:** Mutable Set · `new HashSet<>(values)` · returns `HashSet<T>` · example `var tags = new HashSet<>(Set.of("kotlin", "java"));`

### 44. Kotlin · Sets: Create read-only, mutable, and hash sets

- **ID:** `syntax:collections:set-creation:kotlin:04`
- **Type:** translate
- **Difficulty:** tricky
- **Trap round:** Yes

**Question:** Translate Java Set.of("kotlin", "java") to Kotlin read-only Set construction.

**java snippet:**

```java
var tags = Set.of("kotlin", "java");
```

**Options:**
- **a · correct** `setOf("kotlin", "java")` — `correct`; valid in: kotlin. Kotlin setOf creates a read-only Set interface value.
- **b** `Set.of("kotlin", "java")` — `otherLanguageTwin`; valid in: java. This is Java factory syntax.
- **c** `mutableSetOf("kotlin", "java")` — `wrongReceiver`; valid in: none. This asks for a mutable collection instead.
- **d** `readOnlySet("kotlin", "java")` — `nearMiss`; valid in: none. Kotlin has no readOnlySet factory.

**Remember:** Kotlin setOf is read-only by type; Java Set.of is unmodifiable at runtime.

**Answer card reference rows:**
- **kotlin:** Read-only Set · `setOf(values)` · returns `Set<T>` · example `val tags = setOf("kotlin", "java")`
- **java:** Unmodifiable Set · `Set.of(values)` · returns `Set<T>` · example `var tags = Set.of("kotlin", "java");`

### 45. Kotlin · Sets: Check, add, and remove values

- **ID:** `syntax:collections:set-operations:kotlin:01`
- **Type:** predict
- **Difficulty:** easy
- **Trap round:** No

**Question:** Does this membership check print true or false?

**kotlin snippet:**

```kotlin
val tags = setOf("kotlin", "java")
println("java" in tags)
```

**Options:**
- **a · correct** `true` — `correct`; valid in: not applicable. The Set contains the value "java".
- **b** `false` — `semanticTrap`; valid in: not applicable. Membership checks values, not positions.
- **c** `Compile error: use contains()` — `otherLanguageTwin`; valid in: not applicable. Kotlin supports in; Java commonly calls contains(value).
- **d** `Runtime error: UnsupportedOperationException` — `nearMiss`; valid in: not applicable. Read-only Set membership is allowed; only mutation is restricted.

**Remember:** Set membership is read-only; it works on both mutable and read-only sets.

**Answer card reference rows:**
- **kotlin:** Check for a value · `value in set` · returns `Boolean` · example `"kotlin" in tags`
- **java:** Check for a value · `set.contains(value)` · returns `boolean` · example `tags.contains("kotlin")`

### 46. Java · Sets: Check, add, and remove values

- **ID:** `syntax:collections:set-operations:java:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Java: check whether Set<String> tags contains "kotlin".

**Options:**
- **a · correct** `tags.contains("kotlin")` — `correct`; valid in: java. Java Set uses contains(value) for membership.
- **b** `"kotlin" in tags` — `otherLanguageTwin`; valid in: kotlin. The in operator is Kotlin syntax.
- **c** `tags.containsKey("kotlin")` — `wrongReceiver`; valid in: none. containsKey belongs to Map, not Set.
- **d** `tags.has("kotlin")` — `nearMiss`; valid in: none. Java Set does not define has.

**Remember:** Set uses contains(value); Map uses containsKey(key).

**Answer card reference rows:**
- **kotlin:** Check for a value · `value in set` · returns `Boolean` · example `"kotlin" in tags`
- **java:** Check for a value · `set.contains(value)` · returns `boolean` · example `tags.contains("kotlin")`

### 47. Java · Sets: Check, add, and remove values

- **ID:** `syntax:collections:set-operations:java:03`
- **Type:** spotBug
- **Difficulty:** medium
- **Trap round:** No

**Question:** Which membership expression is invalid Java for Set<String> tags?

**java snippet:**

```java
Set<String> tags = Set.of("kotlin", "java");
```

**Options:**
- **a** `tags.contains("java")` — `wrongReceiver`; valid in: java. Set contains is the standard membership check.
- **b** `tags.add("swift")` — `wrongReceiver`; valid in: java. This compiles, though it throws on an unmodifiable Set.of result.
- **c · correct** `"java" in tags` — `correct`; valid in: none. Java has no in membership operator.
- **d** `tags.remove("java")` — `otherLanguageTwin`; valid in: java. This is valid Java Set syntax, but mutation may throw for Set.of.

**Remember:** Java membership uses contains(value), not Kotlin’s in operator.

**Answer card reference rows:**
- **kotlin:** Check for a value · `value in set` · returns `Boolean` · example `"kotlin" in tags`
- **java:** Check for a value · `set.contains(value)` · returns `boolean` · example `tags.contains("kotlin")`

### 48. Java · Sets: Check, add, and remove values

- **ID:** `syntax:collections:set-operations:java:04`
- **Type:** translate
- **Difficulty:** tricky
- **Trap round:** Yes

**Question:** Translate Kotlin "kotlin" in tags to Java Set syntax.

**kotlin snippet:**

```kotlin
val present = "kotlin" in tags
```

**Options:**
- **a · correct** `tags.contains("kotlin")` — `correct`; valid in: java. Java Set membership uses contains(value).
- **b** `"kotlin" in tags` — `otherLanguageTwin`; valid in: kotlin. This is Kotlin operator syntax.
- **c** `tags.containsKey("kotlin")` — `wrongReceiver`; valid in: none. containsKey belongs to Map.
- **d** `tags.has("kotlin")` — `nearMiss`; valid in: none. Java Set has no has method.

**Remember:** Kotlin `value in set` maps to Java `set.contains(value)`.

**Answer card reference rows:**
- **kotlin:** Check for a value · `value in set` · returns `Boolean` · example `"kotlin" in tags`
- **java:** Check for a value · `set.contains(value)` · returns `boolean` · example `tags.contains("kotlin")`

### 49. Java · Sets: Combine and compare sets

- **ID:** `syntax:collections:set-algebra:java:01`
- **Type:** predict
- **Difficulty:** easy
- **Trap round:** Yes

**Question:** What size is first after this union-style operation?

**java snippet:**

```java
var first = new HashSet<>(Set.of("a", "b"));
var second = Set.of("b", "c");
first.addAll(second);
System.out.println(first.size());
```

**Options:**
- **a · correct** `3` — `correct`; valid in: not applicable. addAll mutates first and duplicate "b" is stored only once.
- **b** `2` — `semanticTrap`; valid in: not applicable. This would be the size if first had not been mutated.
- **c** `4` — `nearMiss`; valid in: not applicable. A Set removes duplicates, so "b" is not added twice.
- **d** `Compile error: addAll returns a new Set` — `otherLanguageTwin`; valid in: not applicable. Kotlin union returns a new Set; Java addAll mutates its receiver.

**Remember:** Java addAll mutates the receiver; Kotlin union returns a new Set.

**Answer card reference rows:**
- **kotlin:** Union · `first union second` · returns `Set<T>` · example `firstTags union secondTags`
- **java:** Union into first Set · `first.addAll(second)` · returns `boolean` · example `firstTags.addAll(secondTags);`

### 50. Kotlin · Sets: Combine and compare sets

- **ID:** `syntax:collections:set-algebra:kotlin:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Kotlin: return a new Set containing values from either first or second.

**Options:**
- **a · correct** `first union second` — `correct`; valid in: kotlin. Kotlin union returns a new Set without mutating first.
- **b** `first.addAll(second)` — `otherLanguageTwin`; valid in: java. Java Set addAll mutates the receiver and returns Boolean.
- **c** `first intersect second` — `wrongReceiver`; valid in: none. Intersection keeps only values present in both sets.
- **d** `first.merge(second)` — `nearMiss`; valid in: none. Kotlin Set has no merge operation.

**Remember:** Kotlin union builds a result; Java addAll changes the receiver.

**Answer card reference rows:**
- **kotlin:** Union · `first union second` · returns `Set<T>` · example `firstTags union secondTags`
- **java:** Union into first Set · `first.addAll(second)` · returns `boolean` · example `firstTags.addAll(secondTags);`

### 51. Kotlin · Sets: Combine and compare sets

- **ID:** `syntax:collections:set-algebra:kotlin:03`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Kotlin: which is the most idiomatic way to return a new Set shared by a and b?

**Options:**
- **a · correct** `a intersect b` — `correct`; valid in: kotlin. Kotlin intersect returns a new Set containing shared values.
- **b** `a.stream().filter(b::contains).collect(Collectors.toSet())` — `otherLanguageTwin`; valid in: java. Java Streams can collect matching elements into a new Set.
- **c** `a union b` — `wrongReceiver`; valid in: none. Union keeps values from either Set, not only shared values.
- **d** `a.intersect(b)` — `nearMiss`; valid in: kotlin. The method-call form works too; Kotlin conventionally uses the infix form here.

**Remember:** intersect returns a new Set containing only shared values.

**Answer card reference rows:**
- **kotlin:** Intersection · `first intersect second` · returns `Set<T>` · example `firstTags intersect secondTags`
- **java:** Intersection in first Set · `first.retainAll(second)` · returns `boolean` · example `firstTags.retainAll(secondTags);`

### 52. Kotlin · Sets: Combine and compare sets

- **ID:** `syntax:collections:set-algebra:kotlin:04`
- **Type:** translate
- **Difficulty:** tricky
- **Trap round:** Yes

**Question:** Translate Java first.retainAll(second) to Kotlin, returning the shared values without mutating first.

**java snippet:**

```java
first.retainAll(second);
```

**Options:**
- **a · correct** `first intersect second` — `correct`; valid in: kotlin. Kotlin intersect returns a new Set and leaves first unchanged.
- **b** `first.retainAll(second)` — `otherLanguageTwin`; valid in: java. This Java method mutates first.
- **c** `first union second` — `wrongReceiver`; valid in: none. Union keeps values from either Set, not only common values.
- **d** `first.intersectInPlace(second)` — `nearMiss`; valid in: none. Kotlin Set has no intersectInPlace method.

**Remember:** Kotlin intersect is non-mutating; Java retainAll mutates its receiver.

**Answer card reference rows:**
- **kotlin:** Intersection · `first intersect second` · returns `Set<T>` · example `firstTags intersect secondTags`
- **java:** Intersection in first Set · `first.retainAll(second)` · returns `boolean` · example `firstTags.retainAll(secondTags);`

### 53. Kotlin · Maps and HashMaps: Create read-only and mutable maps

- **ID:** `syntax:collections:map-creation:kotlin:01`
- **Type:** predict
- **Difficulty:** easy
- **Trap round:** Yes

**Question:** What happens when this code assigns a new score?

**kotlin snippet:**

```kotlin
val scores = mapOf("Ada" to 95)
scores["Lin"] = 80
```

**Options:**
- **a · correct** `Compile error: Map is read-only` — `correct`; valid in: not applicable. mapOf returns a read-only Map type that cannot be assigned into.
- **b** `Compiles; Lin maps to 80` — `semanticTrap`; valid in: not applicable. Use mutableMapOf when the map needs updates.
- **c** `Compiles, then throws UnsupportedOperationException` — `otherLanguageTwin`; valid in: not applicable. That is Java Map.of mutation behavior at runtime.
- **d** `Compiles; assignment returns null` — `nearMiss`; valid in: not applicable. The assignment is rejected at compile time for this Map type.

**Remember:** Kotlin mapOf is read-only by type; Java Map.of is unmodifiable at runtime.

**Answer card reference rows:**
- **kotlin:** Read-only Map · `mapOf(key to value)` · returns `Map<K, V>` · example `val scores = mapOf("Ada" to 95)`
- **java:** Unmodifiable Map · `Map.of(key, value)` · returns `Map<K, V>` · example `var scores = Map.of("Ada", 95);`
- **kotlin:** Mutable Map · `mutableMapOf(key to value)` · returns `MutableMap<K, V>` · example `val scores = mutableMapOf("Ada" to 95)`
- **java:** Mutable Map · `new HashMap<>(source)` · returns `HashMap<K, V>` · example `var scores = new HashMap<>(Map.of("Ada", 95));`

### 54. Java · Maps and HashMaps: Create read-only and mutable maps

- **ID:** `syntax:collections:map-creation:java:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Java: create a mutable HashMap copy of Map.of("Ada", 95).

**Options:**
- **a · correct** `new HashMap<>(Map.of("Ada", 95))` — `correct`; valid in: java. HashMap copies the entries into a mutable map.
- **b** `hashMapOf("Ada" to 95)` — `otherLanguageTwin`; valid in: kotlin. This is Kotlin HashMap factory syntax.
- **c** `Map.of("Ada", 95)` — `wrongReceiver`; valid in: none. Map.of creates an unmodifiable map, not a mutable HashMap copy.
- **d** `HashMap.of("Ada", 95)` — `nearMiss`; valid in: none. HashMap has no static of factory.

**Remember:** Java copies Map.of into new HashMap when later updates are required.

**Answer card reference rows:**
- **kotlin:** Mutable Map · `mutableMapOf(key to value)` · returns `MutableMap<K, V>` · example `val scores = mutableMapOf("Ada" to 95)`
- **java:** Mutable Map · `new HashMap<>(source)` · returns `HashMap<K, V>` · example `var scores = new HashMap<>(Map.of("Ada", 95));`

### 55. Java · Maps and HashMaps: Create read-only and mutable maps

- **ID:** `syntax:collections:map-creation:java:03`
- **Type:** spotBug
- **Difficulty:** medium
- **Trap round:** No

**Question:** Which expression is not a valid Java map factory or constructor?

**java snippet:**

```java
Map<String, Integer> scores = Map.of("Ada", 95);
```

**Options:**
- **a** `Map.of("Ada", 95)` — `wrongReceiver`; valid in: java. Map.of is a valid unmodifiable map factory.
- **b** `new HashMap<>(Map.of("Ada", 95))` — `wrongReceiver`; valid in: java. This creates a mutable copy.
- **c · correct** `HashMap.of("Ada", 95)` — `correct`; valid in: none. HashMap does not define a static of factory.
- **d** `new HashMap<>()` — `otherLanguageTwin`; valid in: java. This is a valid Java empty mutable map constructor.

**Remember:** Map.of is a factory on the interface; HashMap is constructed with new.

**Answer card reference rows:**
- **kotlin:** Read-only Map · `mapOf(key to value)` · returns `Map<K, V>` · example `val scores = mapOf("Ada" to 95)`
- **java:** Unmodifiable Map · `Map.of(key, value)` · returns `Map<K, V>` · example `var scores = Map.of("Ada", 95);`
- **kotlin:** Mutable Map · `mutableMapOf(key to value)` · returns `MutableMap<K, V>` · example `val scores = mutableMapOf("Ada" to 95)`
- **java:** Mutable Map · `new HashMap<>(source)` · returns `HashMap<K, V>` · example `var scores = new HashMap<>(Map.of("Ada", 95));`

### 56. Java · Maps and HashMaps: Create read-only and mutable maps

- **ID:** `syntax:collections:map-creation:java:04`
- **Type:** translate
- **Difficulty:** tricky
- **Trap round:** Yes

**Question:** Translate Kotlin hashMapOf("Ada" to 95) to Java mutable-map construction.

**kotlin snippet:**

```kotlin
val scores = hashMapOf("Ada" to 95)
```

**Options:**
- **a · correct** `new HashMap<>(Map.of("Ada", 95))` — `correct`; valid in: java. The constructor copies entries into a mutable Java HashMap.
- **b** `hashMapOf("Ada" to 95)` — `otherLanguageTwin`; valid in: kotlin. This is Kotlin factory and pair syntax.
- **c** `Map.of("Ada", 95)` — `wrongReceiver`; valid in: none. Map.of creates an unmodifiable map, not the requested mutable HashMap.
- **d** `HashMap.of("Ada", 95)` — `nearMiss`; valid in: none. HashMap has no of factory.

**Remember:** Kotlin hashMapOf is mutable; Java copies Map.of into a HashMap.

**Answer card reference rows:**
- **kotlin:** HashMap · `hashMapOf(key to value)` · returns `HashMap<K, V>` · example `val scores = hashMapOf("Ada" to 95)`
- **java:** Empty HashMap · `new HashMap<>()` · returns `HashMap<K, V>` · example `Map<String, Integer> scores = new HashMap<>();`

### 57. Java · Maps and HashMaps: Read and update values

- **ID:** `syntax:collections:map-operations:java:01`
- **Type:** predict
- **Difficulty:** easy
- **Trap round:** No

**Question:** What value is assigned when key "Lin" is missing?

**java snippet:**

```java
var scores = Map.of("Ada", 95);
int score = scores.getOrDefault("Lin", 0);
```

**Options:**
- **a · correct** `0` — `correct`; valid in: not applicable. getOrDefault returns the supplied fallback for an absent key.
- **b** `null` — `semanticTrap`; valid in: not applicable. That is the usual result of get(key), not getOrDefault here.
- **c** `95` — `nearMiss`; valid in: not applicable. 95 belongs to a different key and is not the fallback.
- **d** `Compile error: Map has no default lookup` — `otherLanguageTwin`; valid in: not applicable. Java Map defines getOrDefault(key, defaultValue).

**Remember:** Java getOrDefault gives an explicit fallback; plain get may return null.

**Answer card reference rows:**
- **kotlin:** Read with a default · `map.getOrDefault(key, default)` · returns `V` · example `scores.getOrDefault("Lin", 0)`
- **java:** Read with a default · `map.getOrDefault(key, default)` · returns `V` · example `scores.getOrDefault("Lin", 0)`

### 58. Kotlin · Maps and HashMaps: Read and update values

- **ID:** `syntax:collections:map-operations:kotlin:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Kotlin: use the most idiomatic get-or-create form for "Lin", inserting 0 only when missing.

**Options:**
- **a · correct** `scores.getOrPut("Lin") { 0 }` — `correct`; valid in: kotlin. getOrPut returns an existing value or stores the default.
- **b** `scores.putIfAbsent("Lin", 0)` — `otherLanguageTwin`; valid in: java, kotlin. This Java-style method works through Kotlin interop; getOrPut is idiomatic.
- **c** `scores["Lin"] = 0` — `semanticTrap`; valid in: none. This overwrites an existing value instead of keeping it.
- **d** `scores.getOrCreate("Lin", 0)` — `nearMiss`; valid in: none. Kotlin MutableMap has getOrPut, not getOrCreate.

**Remember:** getOrPut preserves an existing value and creates only when needed.

**Answer card reference rows:**
- **kotlin:** Get or create value · `map.getOrPut(key) { default }` · returns `V` · example `scores.getOrPut("Lin") { 0 }`
- **java:** Insert only if absent · `map.putIfAbsent(key, value)` · returns `V (previous value)` · example `scores.putIfAbsent("Lin", 0);`

### 59. Java · Maps and HashMaps: Read and update values

- **ID:** `syntax:collections:map-operations:java:03`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** Yes

**Question:** Java: read "Lin" from scores and use 0 when the key is absent.

**Options:**
- **a · correct** `scores.getOrDefault("Lin", 0)` — `correct`; valid in: java. getOrDefault returns 0 when the key is missing.
- **b** `scores["Lin"] ?: 0` — `otherLanguageTwin`; valid in: kotlin. Kotlin uses indexed lookup with Elvis for a fallback.
- **c** `scores.get("Lin")` — `semanticTrap`; valid in: none. get can return null; it does not supply the required 0.
- **d** `scores.getOrCreate("Lin", 0)` — `nearMiss`; valid in: none. Java Map has no getOrCreate method.

**Remember:** getOrDefault reads with a fallback; putIfAbsent writes only when missing.

**Answer card reference rows:**
- **kotlin:** Read with a default · `map.getOrDefault(key, default)` · returns `V` · example `scores.getOrDefault("Lin", 0)`
- **java:** Read with a default · `map.getOrDefault(key, default)` · returns `V` · example `scores.getOrDefault("Lin", 0)`

### 60. Kotlin · Maps and HashMaps: Read and update values

- **ID:** `syntax:collections:map-operations:kotlin:04`
- **Type:** translate
- **Difficulty:** medium
- **Trap round:** Yes

**Question:** Translate Java scores.putIfAbsent("Lin", 0) to the most idiomatic Kotlin get-or-create form.

**java snippet:**

```java
scores.putIfAbsent("Lin", 0);
```

**Options:**
- **a · correct** `scores.getOrPut("Lin") { 0 }` — `correct`; valid in: kotlin. Kotlin getOrPut returns the existing value or stores the default.
- **b** `scores.putIfAbsent("Lin", 0)` — `otherLanguageTwin`; valid in: java, kotlin. This Java-style method works through Kotlin interop; getOrPut is idiomatic.
- **c** `scores["Lin"] = 0` — `semanticTrap`; valid in: none. Assignment replaces an existing score instead of preserving it.
- **d** `scores.getOrCreate("Lin", 0)` — `nearMiss`; valid in: none. There is no getOrCreate operation in the reference.

**Remember:** Kotlin getOrPut is a get plus conditional insertion, not unconditional assignment.

**Answer card reference rows:**
- **kotlin:** Get or create value · `map.getOrPut(key) { default }` · returns `V` · example `scores.getOrPut("Lin") { 0 }`
- **java:** Insert only if absent · `map.putIfAbsent(key, value)` · returns `V (previous value)` · example `scores.putIfAbsent("Lin", 0);`

### 61. Kotlin · Maps and HashMaps: Check keys and values

- **ID:** `syntax:collections:map-membership:kotlin:01`
- **Type:** predict
- **Difficulty:** easy
- **Trap round:** No

**Question:** Does this print true or false?

**kotlin snippet:**

```kotlin
val scores = mapOf("Ada" to 95)
println(95 in scores.values)
```

**Options:**
- **a · correct** `true` — `correct`; valid in: not applicable. scores.values contains the mapped value 95.
- **b** `false` — `semanticTrap`; valid in: not applicable. This would be false if checking the map keys instead.
- **c** `Compile error: in checks map keys only` — `otherLanguageTwin`; valid in: not applicable. in on a Map checks keys; scores.values is a value collection.
- **d** `Runtime error: NoSuchElementException` — `nearMiss`; valid in: not applicable. Collection membership returns a Boolean and does not throw here.

**Remember:** For a Kotlin Map, `in map` checks keys; `in map.values` checks values.

**Answer card reference rows:**
- **kotlin:** Check for a value · `value in map.values` · returns `Boolean` · example `95 in scores.values`
- **java:** Check for a value · `map.containsValue(value)` · returns `boolean` · example `scores.containsValue(95)`

### 62. Java · Maps and HashMaps: Check keys and values

- **ID:** `syntax:collections:map-membership:java:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Java: check whether any value in scores equals 95.

**Options:**
- **a · correct** `scores.containsValue(95)` — `correct`; valid in: java. Java Map uses containsValue to search mapped values.
- **b** `95 in scores.values` — `otherLanguageTwin`; valid in: kotlin. This is Kotlin membership syntax.
- **c** `scores.containsKey(95)` — `wrongReceiver`; valid in: none. containsKey searches the key set, not the values.
- **d** `scores.hasValue(95)` — `nearMiss`; valid in: none. Map has containsValue, not hasValue.

**Remember:** Java Map separates containsKey(key) from containsValue(value).

**Answer card reference rows:**
- **kotlin:** Check for a value · `value in map.values` · returns `Boolean` · example `95 in scores.values`
- **java:** Check for a value · `map.containsValue(value)` · returns `boolean` · example `scores.containsValue(95)`

### 63. Kotlin · Maps and HashMaps: Check keys and values

- **ID:** `syntax:collections:map-membership:kotlin:03`
- **Type:** spotBug
- **Difficulty:** medium
- **Trap round:** No

**Question:** Which expression is type-incompatible with Map<String, Int> scores?

**kotlin snippet:**

```kotlin
val scores = mapOf("Ada" to 95)
```

**Options:**
- **a** `"Ada" in scores` — `wrongReceiver`; valid in: kotlin. This checks a String key.
- **b** `95 in scores.values` — `wrongReceiver`; valid in: kotlin. This checks an Int mapped value.
- **c · correct** `"Ada" in scores.values` — `correct`; valid in: none. values is a Collection<Int>, not a Collection<String>.
- **d** `scores.containsKey("Ada")` — `otherLanguageTwin`; valid in: kotlin. Kotlin Map provides containsKey for a key lookup.

**Remember:** Read the map’s generic types before checking keys or values.

**Answer card reference rows:**
- **kotlin:** Check for a key · `key in map` · returns `Boolean` · example `"Ada" in scores`
- **java:** Check for a key · `map.containsKey(key)` · returns `boolean` · example `scores.containsKey("Ada")`
- **kotlin:** Check for a value · `value in map.values` · returns `Boolean` · example `95 in scores.values`
- **java:** Check for a value · `map.containsValue(value)` · returns `boolean` · example `scores.containsValue(95)`

### 64. Java · Maps and HashMaps: Check keys and values

- **ID:** `syntax:collections:map-membership:java:04`
- **Type:** translate
- **Difficulty:** medium
- **Trap round:** Yes

**Question:** Translate Kotlin 95 in scores.values to Java value membership.

**kotlin snippet:**

```kotlin
val hasScore = 95 in scores.values
```

**Options:**
- **a · correct** `scores.containsValue(95)` — `correct`; valid in: java, kotlin. Java Map checks mapped values with containsValue.
- **b** `95 in scores.values` — `otherLanguageTwin`; valid in: kotlin. The in operator is Kotlin syntax.
- **c** `scores.containsKey(95)` — `wrongReceiver`; valid in: none. This checks keys, which are String in this map.
- **d** `scores.hasValue(95)` — `nearMiss`; valid in: none. Java Map has no hasValue method.

**Remember:** Translate Kotlin `value in map.values` to Java `map.containsValue(value)`.

**Answer card reference rows:**
- **kotlin:** Check for a value · `value in map.values` · returns `Boolean` · example `95 in scores.values`
- **java:** Check for a value · `map.containsValue(value)` · returns `boolean` · example `scores.containsValue(95)`

### 65. Java · Maps and HashMaps: Remove entries

- **ID:** `syntax:collections:map-removal:java:01`
- **Type:** predict
- **Difficulty:** easy
- **Trap round:** No

**Question:** Does conditional remove delete Ada’s entry?

**java snippet:**

```java
var scores = new HashMap<>(Map.of("Ada", 95));
boolean removed = scores.remove("Ada", 90);
```

**Options:**
- **a · correct** `No; remove returns false and keeps Ada -> 95` — `correct`; valid in: not applicable. The key exists, but its current value does not equal 90.
- **b** `Yes; remove returns true and deletes Ada` — `semanticTrap`; valid in: not applicable. The two-argument overload removes only when both key and value match.
- **c** `Compile error: remove accepts one argument` — `semanticTrap`; valid in: not applicable. Java Map also supports conditional remove(key, value).
- **d** `No; remove returns true and keeps the entry` — `nearMiss`; valid in: not applicable. A failed conditional removal returns false.

**Remember:** Map.remove(key, value) is conditional; a mismatched value leaves the entry.

**Answer card reference rows:**
- **kotlin:** Remove matching key and value · `map.remove(key, value)` · returns `Boolean` · example `scores.remove("Ada", 95)`
- **java:** Remove matching key and value · `map.remove(key, value)` · returns `boolean` · example `scores.remove("Ada", 95);`

### 66. Kotlin · Maps and HashMaps: Remove entries

- **ID:** `syntax:collections:map-removal:kotlin:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Kotlin: remove "Ada" only when its current value is 95.

**Options:**
- **a · correct** `scores.remove("Ada", 95)` — `correct`; valid in: kotlin, java. The two-argument form removes only a matching key-value pair.
- **b** `scores.remove("Ada")` — `semanticTrap`; valid in: none. This removes by key regardless of its current value.
- **c** `scores.removeValue("Ada", 95)` — `wrongReceiver`; valid in: none. Map has no removeValue operation.
- **d** `scores.delete("Ada", 95)` — `nearMiss`; valid in: none. Kotlin Map uses remove, not delete.

**Remember:** The two-argument remove is conditional; the one-argument form removes by key.

**Answer card reference rows:**
- **kotlin:** Remove matching key and value · `map.remove(key, value)` · returns `Boolean` · example `scores.remove("Ada", 95)`
- **java:** Remove matching key and value · `map.remove(key, value)` · returns `boolean` · example `scores.remove("Ada", 95);`

### 67. Kotlin · Maps and HashMaps: Remove entries

- **ID:** `syntax:collections:map-removal:kotlin:03`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Kotlin: which call removes the entry for key "Ada" from mutable map scores?

**Options:**
- **a · correct** `scores.remove("Ada")` — `correct`; valid in: kotlin, java. One-argument remove deletes the entry for this key.
- **b** `scores.remove("Ada", 95)` — `semanticTrap`; valid in: none. This removes only when the mapped value is 95.
- **c** `scores.removeKey("Ada")` — `nearMiss`; valid in: none. Map has no removeKey method.
- **d** `scores.delete("Ada")` — `wrongReceiver`; valid in: none. Kotlin Map uses remove, not delete.

**Remember:** One-argument Map.remove deletes the entry for that key.

**Answer card reference rows:**
- **kotlin:** Remove by key · `map.remove(key)` · returns `V?` · example `scores.remove("Ada")`
- **java:** Remove by key · `map.remove(key)` · returns `V` · example `scores.remove("Ada");`

### 68. Java · Maps and HashMaps: Remove entries

- **ID:** `syntax:collections:map-removal:java:04`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Java: remove "Ada" only if its current mapped value is 95.

**Options:**
- **a · correct** `scores.remove("Ada", 95)` — `correct`; valid in: java, kotlin. Map.remove(key, value) removes only an exact key-value match.
- **b** `scores.remove("Ada")` — `semanticTrap`; valid in: none. This removes by key even if its mapped value is not 95.
- **c** `scores.removeValue("Ada", 95)` — `wrongReceiver`; valid in: none. Map has no removeValue method.
- **d** `scores.delete("Ada", 95)` — `nearMiss`; valid in: none. Java Map uses remove, not delete.

**Remember:** Conditional remove protects an entry if its value has changed.

**Answer card reference rows:**
- **kotlin:** Remove matching key and value · `map.remove(key, value)` · returns `Boolean` · example `scores.remove("Ada", 95)`
- **java:** Remove matching key and value · `map.remove(key, value)` · returns `boolean` · example `scores.remove("Ada", 95);`

### 69. Kotlin · Maps and HashMaps: Get keys, values, and entries

- **ID:** `syntax:collections:map-views:kotlin:01`
- **Type:** predict
- **Difficulty:** easy
- **Trap round:** No

**Question:** Does this check print true or false?

**kotlin snippet:**

```kotlin
val scores = mapOf("Ada" to 95)
println("Ada" in scores.keys)
```

**Options:**
- **a · correct** `true` — `correct`; valid in: not applicable. scores.keys contains the key "Ada".
- **b** `false` — `semanticTrap`; valid in: not applicable. The key view includes every key in the map.
- **c** `false: Java uses keySet()` — `otherLanguageTwin`; valid in: not applicable. Java Map names this view keySet(); Kotlin keys is a property.
- **d** `Runtime error: UnsupportedOperationException` — `nearMiss`; valid in: not applicable. Reading a Map view is allowed even for a read-only Map.

**Remember:** Kotlin Map exposes keys, values, and entries as properties.

**Answer card reference rows:**
- **kotlin:** Keys · `map.keys` · returns `Set<K>` · example `scores.keys`
- **java:** Keys · `map.keySet()` · returns `Set<K>` · example `scores.keySet()`
- **kotlin:** Values · `map.values` · returns `Collection<V>` · example `scores.values`
- **java:** Values · `map.values()` · returns `Collection<V>` · example `scores.values()`
- **kotlin:** Key-value entries · `map.entries` · returns `Set<Map.Entry<K, V>>` · example `scores.entries`
- **java:** Key-value entries · `map.entrySet()` · returns `Set<Map.Entry<K, V>>` · example `scores.entrySet()`

### 70. Java · Maps and HashMaps: Get keys, values, and entries

- **ID:** `syntax:collections:map-views:java:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Java: get a view of key-value entries from Map<String, Integer> scores.

**Options:**
- **a · correct** `scores.entrySet()` — `correct`; valid in: java. Java Map entrySet returns the key-value entry view.
- **b** `scores.entries` — `otherLanguageTwin`; valid in: kotlin. Kotlin exposes this view as the entries property.
- **c** `scores.getEntries()` — `wrongReceiver`; valid in: none. Java Map does not define getEntries.
- **d** `scores.entryList()` — `nearMiss`; valid in: none. Map has no entryList method.

**Remember:** Java Map uses entrySet(); Kotlin reads map.entries.

**Answer card reference rows:**
- **kotlin:** Key-value entries · `map.entries` · returns `Set<Map.Entry<K, V>>` · example `scores.entries`
- **java:** Key-value entries · `map.entrySet()` · returns `Set<Map.Entry<K, V>>` · example `scores.entrySet()`

### 71. Kotlin · Maps and HashMaps: Get keys, values, and entries

- **ID:** `syntax:collections:map-views:kotlin:03`
- **Type:** translate
- **Difficulty:** medium
- **Trap round:** Yes

**Question:** Translate Java scores.entrySet() to the Kotlin Map view.

**java snippet:**

```java
var entries = scores.entrySet();
```

**Options:**
- **a · correct** `scores.entries` — `correct`; valid in: kotlin. Kotlin exposes the entry view as a property.
- **b** `scores.entrySet()` — `otherLanguageTwin`; valid in: java. This is the Java method form.
- **c** `scores.values` — `wrongReceiver`; valid in: none. This drops the keys and returns only mapped values.
- **d** `scores.entryList` — `nearMiss`; valid in: none. Kotlin Map has entries, not entryList.

**Remember:** Java entrySet() and Kotlin entries expose key-value pairs.

**Answer card reference rows:**
- **kotlin:** Key-value entries · `map.entries` · returns `Set<Map.Entry<K, V>>` · example `scores.entries`
- **java:** Key-value entries · `map.entrySet()` · returns `Set<Map.Entry<K, V>>` · example `scores.entrySet()`

### 72. Java · Maps and HashMaps: Get keys, values, and entries

- **ID:** `syntax:collections:map-views:java:04`
- **Type:** translate
- **Difficulty:** medium
- **Trap round:** Yes

**Question:** Translate Kotlin scores.values to Java’s map-values view.

**kotlin snippet:**

```kotlin
val values = scores.values
```

**Options:**
- **a · correct** `scores.values()` — `correct`; valid in: java. Java Map exposes its values view through values().
- **b** `scores.values` — `otherLanguageTwin`; valid in: kotlin. This property access is Kotlin syntax.
- **c** `scores.valueSet()` — `wrongReceiver`; valid in: none. Map has no valueSet method.
- **d** `scores.getValues()` — `nearMiss`; valid in: none. Java Map defines values(), not getValues().

**Remember:** Kotlin uses the values property; Java calls values().

**Answer card reference rows:**
- **kotlin:** Values · `map.values` · returns `Collection<V>` · example `scores.values`
- **java:** Values · `map.values()` · returns `Collection<V>` · example `scores.values()`

### 73. Java · Collections: Check empty state and clear

- **ID:** `syntax:collections:collection-status:java:01`
- **Type:** predict
- **Difficulty:** easy
- **Trap round:** No

**Question:** What does this print for an empty list?

**java snippet:**

```java
var names = new ArrayList<String>();
System.out.println(names.isEmpty());
```

**Options:**
- **a · correct** `true` — `correct`; valid in: not applicable. An empty list has no elements.
- **b** `false` — `semanticTrap`; valid in: not applicable. false would mean at least one element is present.
- **c** `Compile error: use size() == 0` — `otherLanguageTwin`; valid in: not applicable. Java List has an isEmpty method.
- **d** `null` — `nearMiss`; valid in: not applicable. isEmpty returns a Boolean, not null.

**Remember:** isEmpty checks the collection state without needing a size comparison.

**Answer card reference rows:**
- **kotlin:** Check empty · `items.isEmpty()` · returns `Boolean` · example `names.isEmpty()`
- **java:** Check empty · `items.isEmpty()` · returns `boolean` · example `names.isEmpty()`

### 74. Kotlin · Collections: Check empty state and clear

- **ID:** `syntax:collections:collection-status:kotlin:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Kotlin: choose the most idiomatic check that names is not empty.

**Options:**
- **a · correct** `names.isNotEmpty()` — `correct`; valid in: kotlin. Kotlin provides isNotEmpty as a direct positive check.
- **b** `!names.isEmpty()` — `otherLanguageTwin`; valid in: java, kotlin. Java commonly expresses not-empty by negating isEmpty.
- **c** `names.notEmpty()` — `wrongReceiver`; valid in: none. There is no notEmpty method.
- **d** `names.size() > 0` — `nearMiss`; valid in: none. Kotlin collection size is a property, not a method.

**Remember:** Kotlin isNotEmpty reads directly; Java commonly negates isEmpty().

**Answer card reference rows:**
- **kotlin:** Check not empty · `items.isNotEmpty()` · returns `Boolean` · example `names.isNotEmpty()`
- **java:** Check not empty · `!items.isEmpty()` · returns `boolean` · example `!names.isEmpty()`

### 75. Java · Collections: Check empty state and clear

- **ID:** `syntax:collections:collection-status:java:03`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Java: choose the most idiomatic expression that checks whether names is not empty.

**Options:**
- **a · correct** `!names.isEmpty()` — `correct`; valid in: java. Negating isEmpty directly expresses the positive condition.
- **b** `names.isNotEmpty()` — `otherLanguageTwin`; valid in: kotlin. Kotlin provides isNotEmpty as a direct positive check.
- **c** `names.size() > 0` — `nearMiss`; valid in: java. This works in Java but is less idiomatic than negating isEmpty.
- **d** `names.notEmpty()` — `wrongReceiver`; valid in: none. Java Collection has no notEmpty method.

**Remember:** Negate isEmpty() in Java to test whether a collection has elements.

**Answer card reference rows:**
- **kotlin:** Check not empty · `items.isNotEmpty()` · returns `Boolean` · example `names.isNotEmpty()`
- **java:** Check not empty · `!items.isEmpty()` · returns `boolean` · example `!names.isEmpty()`

### 76. Kotlin · Collections: Check empty state and clear

- **ID:** `syntax:collections:collection-status:kotlin:04`
- **Type:** translate
- **Difficulty:** medium
- **Trap round:** Yes

**Question:** Translate Java !names.isEmpty() to the most idiomatic Kotlin check.

**java snippet:**

```java
boolean hasNames = !names.isEmpty();
```

**Options:**
- **a · correct** `names.isNotEmpty()` — `correct`; valid in: kotlin. Kotlin provides a direct positive collection check.
- **b** `!names.isEmpty()` — `otherLanguageTwin`; valid in: java, kotlin. This is the Java-style expression and also compiles in Kotlin.
- **c** `names.notEmpty()` — `wrongReceiver`; valid in: none. There is no notEmpty method.
- **d** `names.size() > 0` — `nearMiss`; valid in: none. Kotlin collection size is a property.

**Remember:** Use Kotlin isNotEmpty() for the positive form of a collection check.

**Answer card reference rows:**
- **kotlin:** Check not empty · `items.isNotEmpty()` · returns `Boolean` · example `names.isNotEmpty()`
- **java:** Check not empty · `!items.isEmpty()` · returns `boolean` · example `!names.isEmpty()`

## Android topics

### 1. Activity with ViewBinding

- **ID:** `android-syntax:activity-view-binding`
- **Question:** Activity with ViewBinding: Which sequence initializes ViewBinding and attaches its root in onCreate?

**Options:**
- **a · correct** Inflate with layoutInflater, then setContentView(binding.root).
- **b** Pass binding to setContentView before inflating it.
- **c** Inflate with savedInstanceState, then show the binding object.
- **d** Set the XML layout, then use binding.root without creating binding.

**Reference sample:**

```kotlin
class MainActivity : AppCompatActivity() {
    private lateinit var binding: ActivityMainBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)
    }
}
```

- **Key parts:** AppCompatActivity, ActivityMainBinding, onCreate, layoutInflater, setContentView
- **Remember:** Inflate the binding in onCreate, then set its root as the content view.

### 2. Intent with extras

- **ID:** `android-syntax:activity-intent-extras`
- **Question:** Intent with extras: Which order passes item_id before opening DetailActivity?

**Options:**
- **a · correct** Add the extra, start the Activity, then read it with getStringExtra.
- **b** Start the Activity first, then add item_id to the Intent.
- **c** Use getStringExtra to pass the value and putExtra to read it.
- **d** Store item_id on the DetailActivity class instead of the Intent.

**Reference sample:**

```kotlin
val intent = Intent(this, DetailActivity::class.java)
intent.putExtra("item_id", itemId)
startActivity(intent)

// In DetailActivity:
val itemId = intent.getStringExtra("item_id")
```

- **Key parts:** Intent(this, DetailActivity::class.java), putExtra, startActivity, getStringExtra
- **Remember:** Put extras on the Intent before starting the destination Activity.

### 3. RecyclerView adapter

- **ID:** `android-syntax:recycler-view-adapter`
- **Question:** RecyclerView adapter: Which set of adapter methods and setup displays names in a RecyclerView?

**Options:**
- **a · correct** Create and bind holders, return names.size, set layoutManager and adapter.
- **b** Implement onBindViewHolder only; RecyclerView creates every row.
- **c** Set an adapter but omit the RecyclerView LayoutManager.
- **d** Return names.size from onBindViewHolder and omit getItemCount.

**Reference sample:**

```kotlin
class NameAdapter(private val names: List<String>) :
    RecyclerView.Adapter<NameAdapter.NameViewHolder>() {
    class NameViewHolder(val binding: ItemNameBinding) :
        RecyclerView.ViewHolder(binding.root)

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int) =
        NameViewHolder(ItemNameBinding.inflate(LayoutInflater.from(parent.context), parent, false))

    override fun onBindViewHolder(holder: NameViewHolder, position: Int) {
        holder.binding.name.text = names[position]
    }

    override fun getItemCount() = names.size
}

recyclerView.layoutManager = LinearLayoutManager(this)
recyclerView.adapter = NameAdapter(names)
```

- **Key parts:** RecyclerView.Adapter, onCreateViewHolder, onBindViewHolder, getItemCount, layoutManager, recyclerView.adapter
- **Remember:** Create holder, bind data by position, report count, then set layout manager and adapter.

### 4. ViewModel with StateFlow

- **ID:** `android-syntax:view-model-state-flow`
- **Question:** ViewModel with StateFlow: Which pattern exposes read-only state and updates it in a ViewModel coroutine?

**Options:**
- **a · correct** Keep MutableStateFlow private, expose StateFlow, update in viewModelScope.
- **b** Expose MutableStateFlow publicly and update it from GlobalScope.
- **c** Use StateFlow as the mutable field and assign values directly.
- **d** Update the flow in a ViewModel constructor without a coroutine scope.

**Reference sample:**

```kotlin
class NamesViewModel : ViewModel() {
    private val _names = MutableStateFlow<List<String>>(emptyList())
    val names: StateFlow<List<String>> = _names.asStateFlow()

    fun addName(name: String) {
        viewModelScope.launch {
            _names.update { current -> current + name }
        }
    }
}
```

- **Key parts:** ViewModel, MutableStateFlow, StateFlow, asStateFlow, viewModelScope.launch, _names.update
- **Remember:** Keep the mutable flow private and expose a read-only StateFlow.

### 5. Fragment transaction

- **ID:** `android-syntax:fragment-transaction`
- **Question:** Fragment transaction: Which Fragment KTX transaction replaces the container and adds it to the back stack?

**Options:**
- **a · correct** commit { replace(...); setReorderingAllowed(true); addToBackStack(null) }
- **b** Call addToBackStack directly on supportFragmentManager.
- **c** Show DetailFragment without replacing the container or committing.
- **d** Call commit before adding the replace and back-stack operations.

**Reference sample:**

```kotlin
supportFragmentManager.commit {
    replace<DetailFragment>(R.id.fragment_container)
    setReorderingAllowed(true)
    addToBackStack(null)
}
```

- **Key parts:** supportFragmentManager.commit, replace<DetailFragment>, setReorderingAllowed, addToBackStack
- **Remember:** A transaction groups the replacement and optional back-stack behavior into one commit.

### 6. Retrofit service

- **ID:** `android-syntax:retrofit-interface`
- **Question:** Retrofit service: Which Retrofit declaration maps GET /users/{id} to a suspending function?

**Options:**
- **a · correct** @GET path plus suspend fun and @Path("id") on the parameter.
- **b** @GET path plus @Query("id") for the {id} URL segment.
- **c** @Path("id") on the parameter with no @GET endpoint.
- **d** @GET path on an ordinary non-suspending function.

**Reference sample:**

```kotlin
interface UserService {
    @GET("users/{id}")
    suspend fun getUser(@Path("id") id: Int): User
}
```

- **Key parts:** interface UserService, @GET, @Path, suspend fun getUser
- **Remember:** Put the endpoint on the function and bind each path placeholder with @Path.

### 7. Room entity and DAO

- **ID:** `android-syntax:room-entity-dao`
- **Question:** Room entity and DAO: Which annotation pairing marks a Room table and its data-access interface?

**Options:**
- **a · correct** @Entity on Note and @Dao on NoteDao.
- **b** @Dao on Note and @Entity on NoteDao.
- **c** @Query on Note and @Insert on NoteDao.
- **d** @Database on both Note and NoteDao.

**Reference sample:**

```kotlin
@Entity
data class Note(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val text: String,
)

@Dao
interface NoteDao {
    @Query("SELECT * FROM Note")
    fun getAll(): Flow<List<Note>>

    @Insert
    suspend fun insert(note: Note)
}
```

- **Key parts:** @Entity, @PrimaryKey, @Dao, @Query, Flow<List<Note>>, @Insert
- **Remember:** Room separates the table model (@Entity) from database operations (@Dao).

### 8. Preferences DataStore

- **ID:** `android-syntax:data-store`
- **Question:** Preferences DataStore: Which DataStore call persists an updated Boolean preference?

**Options:**
- **a · correct** dataStore.edit { preferences[key] = value }
- **b** dataStore.data { preferences[key] = value }
- **c** preferencesDataStore(name) { key = value }
- **d** booleanPreferencesKey(key) = value

**Reference sample:**

```kotlin
val Context.dataStore by preferencesDataStore(name = "settings")
val darkModeKey = booleanPreferencesKey("dark_mode")

val darkModeFlow = context.dataStore.data.map { preferences ->
    preferences[darkModeKey] ?: false
}

suspend fun setDarkMode(enabled: Boolean) {
    context.dataStore.edit { preferences ->
        preferences[darkModeKey] = enabled
    }
}
```

- **Key parts:** preferencesDataStore, booleanPreferencesKey, data.map, darkModeKey, dataStore.edit
- **Remember:** DataStore exposes preferences as a Flow and writes changes through edit.

### 9. Compose state and Button

- **ID:** `android-syntax:compose-button-state`
- **Question:** Compose state and Button: Which Compose pattern preserves a counter across recompositions and updates it on click?

**Options:**
- **a · correct** remember { mutableIntStateOf(0) } and increment inside Button.onClick.
- **b** Declare var count = 0 inside Counter and increment it on click.
- **c** Create mutableIntStateOf(0) without remember on each composition.
- **d** Increment count while composing Text and let Button only display it.

**Reference sample:**

```kotlin
@Composable
fun Counter() {
    var count by remember { mutableIntStateOf(0) }
    Column {
        Text("Count: $count")
        Button(onClick = { count++ }) {
            Text("Add")
        }
    }
}
```

- **Key parts:** @Composable, remember, mutableIntStateOf, Text(, Button(onClick
- **Remember:** Remember UI state, then update it in the event callback.

### 10. Compose LazyColumn

- **ID:** `android-syntax:compose-lazy-column`
- **Question:** Compose LazyColumn: Which LazyColumn builder renders each name as a Text item?

**Options:**
- **a · correct** LazyColumn { items(names) { name -> Text(text = name) } }
- **b** Column { names.forEach { Text(it) } }
- **c** LazyColumn { item(names) { Text(it) } }
- **d** items(names) { Text(it) } outside a LazyColumn.

**Reference sample:**

```kotlin
LazyColumn {
    items(names) { name ->
        Text(text = name)
    }
}
```

- **Key parts:** LazyColumn, items(names), Text(text = name)
- **Remember:** LazyColumn composes visible items on demand; use items(list) for a collection.

### 11. Compose permission request

- **ID:** `android-syntax:permission-request`
- **Question:** Compose permission request: Which Compose API requests CAMERA permission from a button click?

**Options:**
- **a · correct** Register RequestPermission with rememberLauncherForActivityResult; launch on click.
- **b** Use RequestMultiplePermissions while passing a single permission String.
- **c** Use the OpenDocument contract to request CAMERA permission.
- **d** Call launch before registering the activity-result launcher.

**Reference sample:**

```kotlin
val permissionLauncher = rememberLauncherForActivityResult(
    ActivityResultContracts.RequestPermission(),
) { isGranted ->
    if (isGranted) {
        // Continue with the protected action.
    }
}

Button(onClick = { permissionLauncher.launch(Manifest.permission.CAMERA) }) {
    Text("Request camera")
}
```

- **Key parts:** rememberLauncherForActivityResult, RequestPermission(), isGranted, permissionLauncher.launch
- **Remember:** Register the launcher once in composition and call launch from a user action.

### 12. WorkManager request

- **ID:** `android-syntax:work-manager`
- **Question:** WorkManager request: Which sequence enqueues a one-time worker that requires network connectivity?

**Options:**
- **a · correct** Set CONNECTED constraint, build the request, then enqueue it.
- **b** Enqueue the builder first, then apply constraints afterward.
- **c** Set NOT_REQUIRED to make network connectivity mandatory.
- **d** Build Constraints but never attach them to the work request.

**Reference sample:**

```kotlin
val request = OneTimeWorkRequestBuilder<SyncWorker>()
    .setConstraints(
        Constraints.Builder()
            .setRequiredNetworkType(NetworkType.CONNECTED)
            .build(),
    )
    .build()

WorkManager.getInstance(context).enqueue(request)
```

- **Key parts:** OneTimeWorkRequestBuilder<SyncWorker>, Constraints.Builder, NetworkType.CONNECTED, WorkManager.getInstance, .enqueue(request)
- **Remember:** Build the constrained request first, then enqueue it with WorkManager.
