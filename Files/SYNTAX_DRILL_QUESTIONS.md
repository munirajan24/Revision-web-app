# Syntax Drill Question Bank

Generated snapshot of the hand-authored Syntax Drill MCQs and Android sample MCQs.

**178 syntax MCQs · 12 Android MCQs · 190 total**

Each syntax MCQ lists all options with their role, language validity, and rationale. Reference rows are looked up from `src/data/syntax-reference.ts`.

## Contents
- [Core data access](#core-data-access)
- [Iteration](#iteration)
- [Collections](#collections)
- [Everyday syntax](#everyday-syntax)
- [Strings](#strings)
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
- **a · correct answer** 3 — role: `correct`; valid in: not applicable. The String has three UTF-16 code units.
- **b** 2 — role: `semanticTrap`; valid in: not applicable. This counts only the gap between character indexes.
- **c** Compile error: length needs () — role: `otherLanguageTwin`; valid in: not applicable. That is Java method syntax; Kotlin String.length is a property.
- **d** Runtime error: index out of bounds — role: `nearMiss`; valid in: not applicable. Reading length does not index into the String.

**Remember:** Kotlin String length is a property: read it, do not call it.

**Answer-card reference rows:**
- **kotlin:** String · `.length` · returns `Int` · example `input.length`
- **java:** String · `.length()` · returns `int` · example `input.length()`

### 2. Java · Find length or size

- **ID:** `syntax:data-access:length-and-size:java:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** Yes

**Question:** In Java, how do you get the element count of int[] numbers?

**Options:**
- **a · correct answer** `numbers.length` — role: `correct`; valid in: java. Java arrays expose length as a field.
- **b** `numbers.size` — role: `otherLanguageTwin`; valid in: kotlin. Kotlin Array has a size property; Java arrays do not.
- **c** `numbers.size()` — role: `wrongReceiver`; valid in: none. size() belongs to Java collections, not arrays.
- **d** `numbers.getLength()` — role: `nearMiss`; valid in: none. Java arrays do not define getLength().

**Remember:** Java array: .length; Java List: .size(); Java String: .length().

**Answer-card reference rows:**
- **kotlin:** Array · `.size` · returns `Int` · example `numbers.size`
- **java:** Array · `.length` · returns `int` · example `numbers.length`

### 3. Kotlin · Find length or size

- **ID:** `syntax:data-access:length-and-size:kotlin:03`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** Yes

**Question:** Kotlin: which property gives the item count of List<String> items?

**Options:**
- **a · correct answer** `items.size` — role: `correct`; valid in: kotlin. Kotlin collection size is a property.
- **b** `items.size()` — role: `otherLanguageTwin`; valid in: java. Java collections call size() as a method.
- **c** `items.length` — role: `wrongReceiver`; valid in: none. length belongs to String and arrays, not List.
- **d** `items.getSize()` — role: `nearMiss`; valid in: none. Kotlin List has no getSize method.

**Remember:** Kotlin collection size is a property; String length is a different property.

**Answer-card reference rows:**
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
- **a · correct answer** `input.length()` — role: `correct`; valid in: java. Java String length is a method call.
- **b** `input.length` — role: `otherLanguageTwin`; valid in: kotlin. Kotlin String length is a property.
- **c** `input.size()` — role: `wrongReceiver`; valid in: none. String has no size method.
- **d** `input.getLength()` — role: `nearMiss`; valid in: none. Java String has no getLength method.

**Remember:** Kotlin String length is a property; Java String length is a method.

**Answer-card reference rows:**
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
- **a · correct answer** a — role: `correct`; valid in: not applicable. String indexes start at zero, so index 1 is the second character.
- **b** A — role: `semanticTrap`; valid in: not applicable. Index 1 does not refer to the first character.
- **c** d — role: `nearMiss`; valid in: not applicable. The character d is at index 2.
- **d** Compile error: use input[1] — role: `otherLanguageTwin`; valid in: not applicable. Java String uses charAt(index), not Kotlin bracket access.

**Remember:** Java String: charAt(index); Kotlin String: value[index].

**Answer-card reference rows:**
- **kotlin:** String character · `value[index]` · returns `Char` · example `input[0]`
- **java:** String character · `value.charAt(index)` · returns `char` · example `input.charAt(0)`

### 6. Kotlin · Get an item by index

- **ID:** `syntax:data-access:index-items:kotlin:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** Yes

**Question:** Kotlin: which expression reads the first character of input?

**Options:**
- **a · correct answer** `input[0]` — role: `correct`; valid in: kotlin. Kotlin String supports indexed character access.
- **b** `input.charAt(0)` — role: `otherLanguageTwin`; valid in: java. Java String uses charAt; this is not Kotlin String syntax.
- **c** `input.get(0)` — role: `wrongReceiver`; valid in: none. Kotlin String indexing is not a collection get call.
- **d** `input.charAt[0]` — role: `nearMiss`; valid in: none. charAt is a method name, not an indexable property.

**Remember:** Kotlin uses brackets for a character; Java calls charAt(index).

**Answer-card reference rows:**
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
- **a** `input.charAt(0)` — role: `wrongReceiver`; valid in: java. charAt reads a Java String character.
- **b** `numbers[0]` — role: `wrongReceiver`; valid in: java. Java arrays use bracket indexing.
- **c · correct answer** `input[0]` — role: `correct`; valid in: none. Java String is not indexed with brackets.
- **d** `input.length()` — role: `otherLanguageTwin`; valid in: java. Java String length is a method.

**Remember:** Brackets index Java arrays; Java String needs charAt(index).

**Answer-card reference rows:**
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
- **a · correct answer** `input[index]` — role: `correct`; valid in: kotlin. Kotlin String indexing uses brackets and returns Char.
- **b** `input.charAt(index)` — role: `otherLanguageTwin`; valid in: java. Java String reads a character with charAt(index).
- **c** `input.get(index)` — role: `nearMiss`; valid in: kotlin. This valid Kotlin call works, but bracket indexing is more idiomatic.
- **d** `input.charAt[index]` — role: `wrongReceiver`; valid in: none. charAt is a Java method, not an indexable property.

**Remember:** The receiver is a String, so this expression yields one Char.

**Answer-card reference rows:**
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
- **a · correct answer** otl — role: `correct`; valid in: not applicable. Indexes 1, 2, and 3 are included; 4 is excluded.
- **b** otli — role: `semanticTrap`; valid in: not applicable. The end index is exclusive, so index 4 is not copied.
- **c** Kotl — role: `nearMiss`; valid in: not applicable. The start index is 1, so index 0 is omitted.
- **d** Runtime error: index out of bounds — role: `nearMiss`; valid in: not applicable. Both indexes are inside this six-character String.

**Remember:** For substring(start, end), count up to—but not including—the end.

**Answer-card reference rows:**
- **kotlin:** String range · `value.substring(start, end)` · returns `String` · example `input.substring(0, 3)`
- **java:** String range · `value.substring(start, end)` · returns `String` · example `input.substring(0, 3)`

### 10. Java · Get a subrange

- **ID:** `syntax:data-access:subranges:java:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Java: which call copies indexes 0 through 2 from int[] numbers?

**Options:**
- **a · correct answer** `Arrays.copyOfRange(numbers, 0, 3)` — role: `correct`; valid in: java. The upper bound is exclusive, so 3 copies indexes 0, 1, and 2.
- **b** `numbers.copyOfRange(0, 3)` — role: `otherLanguageTwin`; valid in: kotlin. Java arrays use the Arrays utility; Kotlin arrays have the receiver method.
- **c** `numbers.subList(0, 3)` — role: `wrongReceiver`; valid in: none. subList applies to Lists, not arrays.
- **d** `Arrays.copyRange(numbers, 0, 3)` — role: `nearMiss`; valid in: none. The method is named copyOfRange.

**Remember:** Both copyOfRange forms use an exclusive end; Java calls the Arrays utility.

**Answer-card reference rows:**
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
- **a** `items.subList(0, 1)` — role: `wrongReceiver`; valid in: java. List.subList returns a view from start inclusive to end exclusive.
- **b** `items.get(0)` — role: `wrongReceiver`; valid in: java. List.get reads one indexed element.
- **c · correct answer** `numbers.subList(0, 1)` — role: `correct`; valid in: none. Arrays do not have subList; use Arrays.copyOfRange.
- **d** `items.size()` — role: `otherLanguageTwin`; valid in: java. Java List size is a method.

**Remember:** List subList is a view; array ranges use copyOfRange.

**Answer-card reference rows:**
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
- **a · correct answer** `input.substring(1, 4)` — role: `correct`; valid in: kotlin, java. The end index 4 is exclusive, so indexes 1 through 3 are returned.
- **b** `input.substring(1, 3)` — role: `semanticTrap`; valid in: none. This stops before index 3, returning only indexes 1 and 2.
- **c** `input.subString(1, 4)` — role: `nearMiss`; valid in: none. The method name is case-sensitive: substring.
- **d** `input.substring(1, 5)` — role: `nearMiss`; valid in: none. This includes index 4, which is outside the requested range.

**Remember:** The requested indexes stop at 3, so pass 4 as the exclusive end.

**Answer-card reference rows:**
- **kotlin:** String range · `value.substring(start, end)` · returns `String` · example `input.substring(0, 3)`
- **java:** String range · `value.substring(start, end)` · returns `String` · example `input.substring(0, 3)`


## Iteration

### 1. Kotlin · Loop over a range

- **ID:** `syntax:iteration:range-loop:kotlin:01`
- **Type:** predict
- **Difficulty:** easy
- **Trap round:** No

**Question:** How many values does this loop print?

**kotlin snippet:**

```kotlin
for (i in 0..4) println(i)
```

**Options:**
- **a · correct answer** 5: 0, 1, 2, 3, 4 — role: `correct`; valid in: not applicable. The Kotlin .. range includes both endpoints.
- **b** 4: 0, 1, 2, 3 — role: `semanticTrap`; valid in: not applicable. That would be 0 until 4; .. includes 4.
- **c** Compile error: use 0 until 4 — role: `nearMiss`; valid in: not applicable. An inclusive .. range is valid Kotlin.
- **d** Only 0 and 4 — role: `otherLanguageTwin`; valid in: not applicable. Kotlin visits every integer in the inclusive range.

**Remember:** Kotlin .. includes its last value; until stops before it.

**Answer-card reference rows:**
- **kotlin:** Inclusive range · `for (i in start..end)` · returns `No value (loop)` · example `for (i in 0..4) { println(i) }`
- **java:** Inclusive range · `for (int i = start; i <= end; i++)` · returns `No value (loop)` · example `for (int i = 0; i <= 4; i++) { System.out.println(i); }`

### 2. Java · Loop over a range

- **ID:** `syntax:iteration:range-loop:java:02`
- **Type:** chooseTool
- **Difficulty:** easy
- **Trap round:** No

**Question:** Java: loop from 0 through end, including end.

**Options:**
- **a · correct answer** `for (int i = 0; i <= end; i++)` — role: `correct`; valid in: java. The <= condition includes the end value.
- **b** `for (i in 0..end)` — role: `otherLanguageTwin`; valid in: kotlin. Kotlin uses in and .. for an inclusive range.
- **c** `for (int i = 0; i < end; i++)` — role: `semanticTrap`; valid in: none. This stops before end and omits the final value.
- **d** `for (int i = end; i <= 0; i++)` — role: `nearMiss`; valid in: none. The counter starts on the wrong side of this ascending range.

**Remember:** Java inclusive loop: start at the first value and use <= end.

**Answer-card reference rows:**
- **kotlin:** Inclusive range · `for (i in start..end)` · returns `No value (loop)` · example `for (i in 0..4) { println(i) }`
- **java:** Inclusive range · `for (int i = start; i <= end; i++)` · returns `No value (loop)` · example `for (int i = 0; i <= 4; i++) { System.out.println(i); }`

### 3. Kotlin · Loop over a range

- **ID:** `syntax:iteration:range-loop:kotlin:03`
- **Type:** translate
- **Difficulty:** tricky
- **Trap round:** No

**Question:** Translate Java’s inclusive loop from 0 through 4 to Kotlin.

**java snippet:**

```java
for (int i = 0; i <= 4; i++) { println(i); }
```

**Options:**
- **a · correct answer** `for (i in 0..4)` — role: `correct`; valid in: kotlin. The Kotlin .. range includes 4.
- **b** `for (i in 0 until 4)` — role: `semanticTrap`; valid in: none. until excludes 4, changing the loop range.
- **c** `for (int i = 0; i <= 4; i++)` — role: `otherLanguageTwin`; valid in: java. This is Java loop syntax, not Kotlin syntax.
- **d** `for (i in 4..0)` — role: `nearMiss`; valid in: none. This range is descending only if written with downTo.

**Remember:** Translate Java <= end to Kotlin .. end, not until end.

**Answer-card reference rows:**
- **kotlin:** Inclusive range · `for (i in start..end)` · returns `No value (loop)` · example `for (i in 0..4) { println(i) }`
- **java:** Inclusive range · `for (int i = start; i <= end; i++)` · returns `No value (loop)` · example `for (int i = 0; i <= 4; i++) { System.out.println(i); }`

### 4. Java · Loop over a range

- **ID:** `syntax:iteration:range-loop:java:04`
- **Type:** translate
- **Difficulty:** tricky
- **Trap round:** No

**Question:** Translate Kotlin `for (i in 2..5)` to an inclusive Java loop.

**kotlin snippet:**

```kotlin
for (i in 2..5) println(i)
```

**Options:**
- **a · correct answer** `for (int i = 2; i <= 5; i++)` — role: `correct`; valid in: java. The Java loop uses <= to include 5.
- **b** `for (int i = 2; i < 5; i++)` — role: `semanticTrap`; valid in: none. This Java bound excludes 5.
- **c** `for (i in 2..5)` — role: `otherLanguageTwin`; valid in: kotlin. This is the Kotlin range-loop form.
- **d** `for (int i = 5; i >= 2; i++)` — role: `nearMiss`; valid in: none. The increment moves away from the stopping condition.

**Remember:** Kotlin .. and Java <= both include the final number.

**Answer-card reference rows:**
- **kotlin:** Inclusive range · `for (i in start..end)` · returns `No value (loop)` · example `for (i in 0..4) { println(i) }`
- **java:** Inclusive range · `for (int i = start; i <= end; i++)` · returns `No value (loop)` · example `for (int i = 0; i <= 4; i++) { System.out.println(i); }`

### 5. Kotlin · Visit every item

- **ID:** `syntax:iteration:for-each-loop:kotlin:01`
- **Type:** chooseTool
- **Difficulty:** easy
- **Trap round:** No

**Question:** Kotlin: print every String in List<String> names.

**Options:**
- **a · correct answer** `for (name in names)` — role: `correct`; valid in: kotlin. Kotlin for-each uses in between the variable and collection.
- **b** `for (String name : names)` — role: `otherLanguageTwin`; valid in: java. Java enhanced for uses a colon.
- **c** `for (name : names)` — role: `nearMiss`; valid in: none. Kotlin does not use a colon in this loop.
- **d** `names.forEachIndex { name -> }` — role: `semanticTrap`; valid in: none. This invented call is not a standard List operation.

**Remember:** Kotlin uses `item in items`; Java uses `Type item : items`.

**Answer-card reference rows:**
- **kotlin:** Array or collection · `for (item in items)` · returns `No value (loop)` · example `for (item in names) { println(item) }`
- **java:** Array or Iterable · `for (Type item : items)` · returns `No value (loop)` · example `for (String item : names) { System.out.println(item); }`

### 6. Java · Visit every item

- **ID:** `syntax:iteration:for-each-loop:java:02`
- **Type:** spotBug
- **Difficulty:** easy
- **Trap round:** No

**Question:** Which enhanced for-loop header is not valid Java for names?

**java snippet:**

```java
List<String> names = List.of("Ada", "Lin");
```

**Options:**
- **a** `for (String name : names)` — role: `otherLanguageTwin`; valid in: java. This is the valid Java enhanced for form.
- **b** `for (var name : names)` — role: `wrongReceiver`; valid in: java. Java 10+ allows var for the iteration variable.
- **c · correct answer** `for (name in names)` — role: `correct`; valid in: none. The in loop header is Kotlin syntax, not Java.
- **d** `for (String name : names.toArray())` — role: `semanticTrap`; valid in: java. Array iteration is valid, but unnecessary here.

**Remember:** Java enhanced for uses a colon; `in` is Kotlin syntax.

**Answer-card reference rows:**
- **kotlin:** Array or collection · `for (item in items)` · returns `No value (loop)` · example `for (item in names) { println(item) }`
- **java:** Array or Iterable · `for (Type item : items)` · returns `No value (loop)` · example `for (String item : names) { System.out.println(item); }`

### 7. Kotlin · Visit every item

- **ID:** `syntax:iteration:for-each-loop:kotlin:03`
- **Type:** translate
- **Difficulty:** medium
- **Trap round:** No

**Question:** Translate Java `for (String name : names)` into Kotlin.

**java snippet:**

```java
for (String name : names) { System.out.println(name); }
```

**Options:**
- **a · correct answer** `for (name in names)` — role: `correct`; valid in: kotlin. Kotlin uses in to iterate over an Iterable.
- **b** `for (String name : names)` — role: `otherLanguageTwin`; valid in: java. The colon and declared type are Java loop syntax.
- **c** `for (name : names)` — role: `nearMiss`; valid in: none. Kotlin for-each requires in, not a colon.
- **d** `for (name in names.indices)` — role: `semanticTrap`; valid in: none. This iterates indexes, not the names themselves.

**Remember:** When Java visits values with :, Kotlin visits them with in.

**Answer-card reference rows:**
- **kotlin:** Array or collection · `for (item in items)` · returns `No value (loop)` · example `for (item in names) { println(item) }`
- **java:** Array or Iterable · `for (Type item : items)` · returns `No value (loop)` · example `for (String item : names) { System.out.println(item); }`

### 8. Java · Visit every item

- **ID:** `syntax:iteration:for-each-loop:java:04`
- **Type:** translate
- **Difficulty:** medium
- **Trap round:** No

**Question:** Translate Kotlin `for (name in names)` into Java for-each.

**kotlin snippet:**

```kotlin
for (name in names) println(name)
```

**Options:**
- **a · correct answer** `for (String name : names)` — role: `correct`; valid in: java. Java declares the element type and separates it with a colon.
- **b** `for (name in names)` — role: `otherLanguageTwin`; valid in: kotlin. This is Kotlin loop syntax.
- **c** `for (int i = 0; i < names.size(); i++)` — role: `semanticTrap`; valid in: none. This is valid indexed Java, but not the direct for-each form.
- **d** `for (String name of names)` — role: `nearMiss`; valid in: none. Java enhanced for uses a colon, not of.

**Remember:** Java for-each: declare the item type, then `: collection`.

**Answer-card reference rows:**
- **kotlin:** Array or collection · `for (item in items)` · returns `No value (loop)` · example `for (item in names) { println(item) }`
- **java:** Array or Iterable · `for (Type item : items)` · returns `No value (loop)` · example `for (String item : names) { System.out.println(item); }`

### 9. Kotlin · Visit index and item

- **ID:** `syntax:iteration:indexed-loop:kotlin:01`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Kotlin: visit each name together with its zero-based index.

**Options:**
- **a · correct answer** `for ((index, name) in names.withIndex())` — role: `correct`; valid in: kotlin. withIndex supplies index-item pairs for destructuring.
- **b** `for (int i = 0; i < names.size(); i++)` — role: `otherLanguageTwin`; valid in: java. This is the common indexed Java loop.
- **c** `for ((name, index) in names.withIndex())` — role: `semanticTrap`; valid in: none. The pair order is index first, then item.
- **d** `for (index, name in names)` — role: `nearMiss`; valid in: none. Kotlin requires destructuring a pair from withIndex().

**Remember:** Kotlin withIndex returns pairs in `(index, item)` order.

**Answer-card reference rows:**
- **kotlin:** Collection with index · `items.withIndex()` · returns `Iterable<IndexedValue<T>>` · example `for ((index, item) in names.withIndex()) { println("$index: $item") }`
- **java:** Indexed collection loop · `items.get(index)` · returns `T` · example `for (int i = 0; i < names.size(); i++) { System.out.println(i + ": " + names.get(i)); }`

### 10. Java · Visit index and item

- **ID:** `syntax:iteration:indexed-loop:java:02`
- **Type:** predict
- **Difficulty:** easy
- **Trap round:** No

**Question:** What values are printed by this indexed loop?

**java snippet:**

```java
var names = List.of("Ada", "Lin");
for (int i=0; i<names.size(); i++) System.out.println(names.get(i));
```

**Options:**
- **a · correct answer** Ada then Lin — role: `correct`; valid in: not applicable. get(i) reads each item as i runs from zero to size minus one.
- **b** Only Lin — role: `semanticTrap`; valid in: not applicable. The loop starts at index zero, so it prints both values.
- **c** Compile error: use names[i] — role: `otherLanguageTwin`; valid in: not applicable. Java List uses get(i); bracket indexing is not Java List syntax.
- **d** IndexOutOfBoundsException after Lin — role: `nearMiss`; valid in: not applicable. The condition stops before i reaches names.size().

**Remember:** Java indexed lists use get(i); keep the condition below size().

**Answer-card reference rows:**
- **kotlin:** Collection with index · `items.withIndex()` · returns `Iterable<IndexedValue<T>>` · example `for ((index, item) in names.withIndex()) { println("$index: $item") }`
- **java:** Indexed collection loop · `items.get(index)` · returns `T` · example `for (int i = 0; i < names.size(); i++) { System.out.println(i + ": " + names.get(i)); }`

### 11. Kotlin · Visit index and item

- **ID:** `syntax:iteration:indexed-loop:kotlin:03`
- **Type:** translate
- **Difficulty:** tricky
- **Trap round:** No

**Question:** Translate Java’s indexed names loop to Kotlin with both index and item.

**java snippet:**

```java
for (int i = 0; i < names.size(); i++) { print(i + names.get(i)); }
```

**Options:**
- **a · correct answer** `for ((i, name) in names.withIndex())` — role: `correct`; valid in: kotlin. withIndex provides the index and value in that order.
- **b** `for (name in names)` — role: `semanticTrap`; valid in: none. This visits items but does not provide their indexes.
- **c** `for (int i = 0; i < names.size(); i++)` — role: `otherLanguageTwin`; valid in: java. This loop header is Java syntax.
- **d** `for ((name, i) in names.withIndex())` — role: `nearMiss`; valid in: none. Destructuring order is index first, then name.

**Remember:** Use `withIndex()` when Kotlin needs both index and item.

**Answer-card reference rows:**
- **kotlin:** Collection with index · `items.withIndex()` · returns `Iterable<IndexedValue<T>>` · example `for ((index, item) in names.withIndex()) { println("$index: $item") }`
- **java:** Indexed collection loop · `items.get(index)` · returns `T` · example `for (int i = 0; i < names.size(); i++) { System.out.println(i + ": " + names.get(i)); }`

### 12. Java · Visit index and item

- **ID:** `syntax:iteration:indexed-loop:java:04`
- **Type:** translate
- **Difficulty:** tricky
- **Trap round:** No

**Question:** Translate Kotlin `names.withIndex()` iteration to Java List access.

**kotlin snippet:**

```kotlin
for ((i, name) in names.withIndex()) println("$i: $name")
```

**Options:**
- **a · correct answer** `for (int i=0; i<names.size(); i++) names.get(i)` — role: `correct`; valid in: java. Java gets each item by the index in a size-bounded loop.
- **b** `for ((i, name) in names.withIndex())` — role: `otherLanguageTwin`; valid in: kotlin. withIndex and destructuring are Kotlin syntax.
- **c** `for (int i=0; i<=names.size(); i++) names.get(i)` — role: `semanticTrap`; valid in: none. The inclusive bound attempts invalid index size().
- **d** `names.getIndex(i)` — role: `nearMiss`; valid in: none. Java List has get(index), not getIndex(index).

**Remember:** Java uses a counter plus get(i); stop at i < size().

**Answer-card reference rows:**
- **kotlin:** Collection with index · `items.withIndex()` · returns `Iterable<IndexedValue<T>>` · example `for ((index, item) in names.withIndex()) { println("$index: $item") }`
- **java:** Indexed collection loop · `items.get(index)` · returns `T` · example `for (int i = 0; i < names.size(); i++) { System.out.println(i + ": " + names.get(i)); }`

### 13. Kotlin · Visit map entries

- **ID:** `syntax:iteration:map-entries:kotlin:01`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Kotlin: print each key and value from Map<String, Int> scores.

**Options:**
- **a · correct answer** `for ((key, value) in scores)` — role: `correct`; valid in: kotlin. Kotlin Map entries destructure into key and value.
- **b** `for (var entry : scores.entrySet())` — role: `otherLanguageTwin`; valid in: java. Java iterates entries from entrySet().
- **c** `for ((value, key) in scores)` — role: `semanticTrap`; valid in: none. Map entry destructuring is key first, then value.
- **d** `for (key, value in scores.entries())` — role: `nearMiss`; valid in: none. Kotlin entries is a property and each entry is destructured.

**Remember:** Kotlin Map loops destructure entries as `(key, value)`.

**Answer-card reference rows:**
- **kotlin:** Key and value · `for ((key, value) in map)` · returns `No value (loop)` · example `for ((key, value) in scores) { println("$key: $value") }`
- **java:** Key and value · `map.entrySet()` · returns `Set<Map.Entry<K, V>>` · example `for (var entry : scores.entrySet()) { System.out.println(entry.getKey() + ": " + entry.getValue()); }`

### 14. Java · Visit map entries

- **ID:** `syntax:iteration:map-entries:java:02`
- **Type:** spotBug
- **Difficulty:** tricky
- **Trap round:** No

**Question:** Which expression is not a Java Map entry accessor?

**java snippet:**

```java
Map<String, Integer> scores = Map.of("Ada", 95);
```

**Options:**
- **a** `scores.entrySet()` — role: `otherLanguageTwin`; valid in: java. entrySet() is the Java Map entry view.
- **b** `entry.getKey()` — role: `wrongReceiver`; valid in: java. Map.Entry exposes its key through getKey().
- **c** `entry.getValue()` — role: `wrongReceiver`; valid in: java. Map.Entry exposes its value through getValue().
- **d · correct answer** `scores.entries` — role: `correct`; valid in: none. entries is Kotlin property syntax, not a Java Map member.

**Remember:** Java: entrySet(), then each entry exposes getKey() and getValue().

**Answer-card reference rows:**
- **kotlin:** Key and value · `for ((key, value) in map)` · returns `No value (loop)` · example `for ((key, value) in scores) { println("$key: $value") }`
- **java:** Key and value · `map.entrySet()` · returns `Set<Map.Entry<K, V>>` · example `for (var entry : scores.entrySet()) { System.out.println(entry.getKey() + ": " + entry.getValue()); }`

### 15. Kotlin · Visit map entries

- **ID:** `syntax:iteration:map-entries:kotlin:03`
- **Type:** translate
- **Difficulty:** medium
- **Trap round:** No

**Question:** Translate Java entrySet iteration into Kotlin key-value destructuring.

**java snippet:**

```java
for (var entry : scores.entrySet()) print(entry.getKey());
```

**Options:**
- **a · correct answer** `for ((key, value) in scores)` — role: `correct`; valid in: kotlin. Kotlin iterates the map and destructures each entry.
- **b** `for (var entry : scores.entrySet())` — role: `otherLanguageTwin`; valid in: java. This is Java enhanced-for syntax.
- **c** `for ((value, key) in scores)` — role: `semanticTrap`; valid in: none. Kotlin entry destructuring puts key before value.
- **d** `for (key in scores.values)` — role: `nearMiss`; valid in: none. values has no keys and discards entry association.

**Remember:** Kotlin loops directly over a Map; pairs are `(key, value)`.

**Answer-card reference rows:**
- **kotlin:** Key and value · `for ((key, value) in map)` · returns `No value (loop)` · example `for ((key, value) in scores) { println("$key: $value") }`
- **java:** Key and value · `map.entrySet()` · returns `Set<Map.Entry<K, V>>` · example `for (var entry : scores.entrySet()) { System.out.println(entry.getKey() + ": " + entry.getValue()); }`

### 16. Java · Visit map entries

- **ID:** `syntax:iteration:map-entries:java:04`
- **Type:** translate
- **Difficulty:** tricky
- **Trap round:** No

**Question:** Translate Kotlin `for ((key, value) in scores)` to Java entry iteration.

**kotlin snippet:**

```kotlin
for ((key, value) in scores) println("$key: $value")
```

**Options:**
- **a · correct answer** `for (var entry : scores.entrySet())` — role: `correct`; valid in: java. Java exposes key-value pairs through entrySet().
- **b** `for ((key, value) in scores)` — role: `otherLanguageTwin`; valid in: kotlin. This is Kotlin Map destructuring syntax.
- **c** `for (var key : scores.values())` — role: `semanticTrap`; valid in: none. values() contains values only, not key-value pairs.
- **d** `for (var entry : scores.entries)` — role: `nearMiss`; valid in: none. Java Map has entrySet(), not entries.

**Remember:** Kotlin map iteration pairs map to Java Map.entrySet().

**Answer-card reference rows:**
- **kotlin:** Key and value · `for ((key, value) in map)` · returns `No value (loop)` · example `for ((key, value) in scores) { println("$key: $value") }`
- **java:** Key and value · `map.entrySet()` · returns `Set<Map.Entry<K, V>>` · example `for (var entry : scores.entrySet()) { System.out.println(entry.getKey() + ": " + entry.getValue()); }`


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
- **a · correct answer** Compile error: List has no add — role: `correct`; valid in: not applicable. listOf returns a read-only List interface.
- **b** Compiles and names now has 3 items — role: `semanticTrap`; valid in: not applicable. Use mutableListOf for a List that supports add.
- **c** Compiles, then throws UnsupportedOperationException — role: `otherLanguageTwin`; valid in: not applicable. That runtime behavior describes Java List.of in this scenario.
- **d** Compiles; add returns false and leaves it unchanged — role: `nearMiss`; valid in: not applicable. Kotlin read-only List does not expose add at compile time.

**Remember:** Kotlin listOf is read-only at the type level; choose mutableListOf to add.

**Answer-card reference rows:**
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
- **a · correct answer** `new ArrayList<>(List.of("Ada", "Lin"))` — role: `correct`; valid in: java. ArrayList is mutable and copies the source elements.
- **b** `mutableListOf("Ada", "Lin")` — role: `otherLanguageTwin`; valid in: kotlin. This is Kotlin collection factory syntax.
- **c** `List.of("Ada", "Lin").add("Sam")` — role: `wrongReceiver`; valid in: none. List.of returns an unmodifiable list; add throws at runtime.
- **d** `ArrayList.of("Ada", "Lin")` — role: `nearMiss`; valid in: none. ArrayList has no static of factory.

**Remember:** Wrap List.of in new ArrayList when Java code must mutate the list.

**Answer-card reference rows:**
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
- **a** `readOnly.containsKey("Lin")` — role: `wrongReceiver`; valid in: kotlin. Read-only Maps allow key lookup.
- **b** `writable["Lin"] = 80` — role: `wrongReceiver`; valid in: kotlin. MutableMap supports indexed assignment.
- **c · correct answer** `readOnly["Lin"] = 80` — role: `correct`; valid in: none. mapOf returns a read-only Map, which cannot be updated.
- **d** `"Ada" in readOnly` — role: `otherLanguageTwin`; valid in: kotlin. Kotlin Map membership checks keys.

**Remember:** Read-only Map permits lookup; use mutableMapOf for assignment.

**Answer-card reference rows:**
- **kotlin:** Set or Map · `setOf(...) / mapOf(...)` · returns `Set<T> / Map<K, V>` · example `val scores = mapOf("Ada" to 95)`
- **java:** Set or Map · `Set.of(...) / Map.of(...)` · returns `Set<T> / Map<K, V>` · example `var scores = Map.of("Ada", 95);`

### 4. Java · Create collections

- **ID:** `syntax:collections:create-collections:java:04`
- **Type:** chooseTool
- **Difficulty:** tricky
- **Trap round:** Yes

**Question:** Java: which declaration creates an empty mutable List<String> named names?

**Options:**
- **a · correct answer** `List<String> names = new ArrayList<>();` — role: `correct`; valid in: java. ArrayList is mutable and can be referenced as a List.
- **b** `val names = mutableListOf<String>()` — role: `otherLanguageTwin`; valid in: kotlin. This Kotlin declaration creates a mutable list.
- **c** `List<String> names = List.of();` — role: `semanticTrap`; valid in: none. List.of creates an unmodifiable list, not a mutable one.
- **d** `List<String> names = new List<>();` — role: `nearMiss`; valid in: none. List is an interface and cannot be instantiated.

**Remember:** ArrayList is the mutable implementation; List.of is unmodifiable.

**Answer-card reference rows:**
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
- **a · correct answer** [Ada, Lin] — role: `correct`; valid in: not applicable. No matching element was removed, so the list is unchanged.
- **b** [Ada] — role: `semanticTrap`; valid in: not applicable. remove(value) does not remove by numeric position or arbitrary fallback.
- **c** Compile error: remove returns Unit — role: `nearMiss`; valid in: not applicable. The return value may be ignored; the call itself compiles.
- **d** Runtime error: IndexOutOfBoundsException — role: `nearMiss`; valid in: not applicable. Removing a missing value does not index the list.

**Remember:** remove(value) searches for that value; it is not an index operation.

**Answer-card reference rows:**
- **kotlin:** Remove from collection · `items.remove(value)` · returns `Boolean` · example `names.remove("Lin")`
- **java:** Remove from collection · `items.remove(value)` · returns `boolean` · example `names.remove("Lin");`

### 6. Java · Add or remove an item

- **ID:** `syntax:collections:add-remove:java:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Java: which call removes the String "Lin" from List<String> names?

**Options:**
- **a · correct answer** `names.remove("Lin")` — role: `correct`; valid in: java. This selects remove(Object) and removes the matching value.
- **b** `names.removeAt("Lin")` — role: `otherLanguageTwin`; valid in: kotlin. Kotlin removeAt accepts an integer index, not a value.
- **c** `names.remove(1)` — role: `wrongReceiver`; valid in: none. On a List<String>, this argument is not a String value.
- **d** `names.delete("Lin")` — role: `nearMiss`; valid in: none. Java List has remove, not delete.

**Remember:** Java List remove(Object) removes a value; remove(int) removes an index.

**Answer-card reference rows:**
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
- **a** `editable.add(3)` — role: `wrongReceiver`; valid in: kotlin. MutableList exposes add.
- **b** `editable.remove(2)` — role: `wrongReceiver`; valid in: kotlin. MutableList can remove by value.
- **c · correct answer** `fixed.add(3)` — role: `correct`; valid in: none. listOf returns read-only List, which has no add method.
- **d** `editable.add(0, 3)` — role: `semanticTrap`; valid in: kotlin. This inserts at index 0 instead of appending to the end.

**Remember:** Mutation depends on the receiver type, not whether its variable uses val.

**Answer-card reference rows:**
- **kotlin:** Add to mutable collection · `items.add(value)` · returns `Boolean` · example `names.add("Sam")`
- **java:** Add to collection · `items.add(value)` · returns `boolean` · example `names.add("Sam");`

### 8. Java · Add or remove an item

- **ID:** `syntax:collections:add-remove:java:04`
- **Type:** chooseTool
- **Difficulty:** tricky
- **Trap round:** Yes

**Question:** Java: remove the value 1, not index 1, from List<Integer> numbers.

**Options:**
- **a · correct answer** `numbers.remove(Integer.valueOf(1))` — role: `correct`; valid in: java. Boxing selects remove(Object), which searches for the value.
- **b** `numbers.removeAt(1)` — role: `otherLanguageTwin`; valid in: kotlin. Kotlin uses removeAt(index) for indexed removal.
- **c** `numbers.remove(1)` — role: `semanticTrap`; valid in: none. Java selects remove(int), so this removes index 1.
- **d** `numbers.delete(1)` — role: `nearMiss`; valid in: none. Java List has no delete method.

**Remember:** For List<Integer>, remove(1) selects the index overload; box to remove the value.

**Answer-card reference rows:**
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
- **a · correct answer** true — role: `correct`; valid in: not applicable. containsKey checks whether the key "Ada" exists.
- **b** false — role: `semanticTrap`; valid in: not applicable. The value type does not affect a key lookup.
- **c** Compile error: Map has no containsKey — role: `otherLanguageTwin`; valid in: not applicable. Java Map defines containsKey; Kotlin commonly uses key in map.
- **d** The result depends on whether 95 is a key — role: `nearMiss`; valid in: not applicable. Key membership does not test the mapped value.

**Remember:** Map key lookup and value lookup are separate questions.

**Answer-card reference rows:**
- **kotlin:** Map key · `key in map` · returns `Boolean` · example `"Ada" in scores`
- **java:** Map key · `map.containsKey(key)` · returns `boolean` · example `scores.containsKey("Ada")`

### 10. Kotlin · Check whether a value exists

- **ID:** `syntax:collections:membership:kotlin:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** Yes

**Question:** Kotlin: what is the most idiomatic way to check whether "Ada" is a key in scores?

**Options:**
- **a · correct answer** `"Ada" in scores` — role: `correct`; valid in: kotlin. Kotlin Map membership checks keys.
- **b** `scores.containsKey("Ada")` — role: `otherLanguageTwin`; valid in: java, kotlin. This Java-style method also works but is less idiomatic than in.
- **c** `"Ada" in scores.values` — role: `wrongReceiver`; valid in: none. values contains mapped values, not keys.
- **d** `scores.hasKey("Ada")` — role: `nearMiss`; valid in: none. Map has no hasKey member.

**Remember:** Kotlin `key in map` checks keys; use map.values when asking about values.

**Answer-card reference rows:**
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
- **a** `key in scores` — role: `wrongReceiver`; valid in: kotlin. Map membership checks keys.
- **b** `95 in scores.values` — role: `wrongReceiver`; valid in: kotlin. Map values can be checked with contains/in.
- **c · correct answer** `key in scores.values` — role: `correct`; valid in: none. A String cannot be tested against a Collection<Int>.
- **d** `scores.containsKey(key)` — role: `otherLanguageTwin`; valid in: kotlin. The explicit containsKey form is available in Kotlin too.

**Remember:** Check the collection type: keys are String here, values are Int.

**Answer-card reference rows:**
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
- **a · correct answer** `scores.containsKey("Ada")` — role: `correct`; valid in: java. Java Map uses containsKey for key membership.
- **b** `"Ada" in scores` — role: `otherLanguageTwin`; valid in: kotlin. The in operator is Kotlin syntax.
- **c** `scores.containsValue("Ada")` — role: `wrongReceiver`; valid in: none. This checks values, and the map values are not Strings.
- **d** `scores.has("Ada")` — role: `nearMiss`; valid in: none. Java Map has no has method.

**Remember:** Translate Kotlin Map `key in map` to Java Map `containsKey(key)`.

**Answer-card reference rows:**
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
- **a · correct answer** null — role: `correct`; valid in: not applicable. Kotlin map indexing returns null for a missing key.
- **b** 0 — role: `semanticTrap`; valid in: not applicable. A missing value is not replaced with a numeric default automatically.
- **c** NoSuchElementException — role: `semanticTrap`; valid in: not applicable. getValue throws when a key is missing; indexed lookup returns null.
- **d** Compile error: Java requires get("Lin") — role: `otherLanguageTwin`; valid in: not applicable. Java uses get(key); Kotlin indexed lookup is valid.

**Remember:** Kotlin map[key] is nullable when the key may be absent.

**Answer-card reference rows:**
- **kotlin:** Read value · `map[key]` · returns `V?` · example `scores["Ada"]`
- **java:** Read value · `map.get(key)` · returns `V` · example `scores.get("Ada")`

### 14. Java · Read or update a map value

- **ID:** `syntax:collections:map-lookup:java:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Java: read key "Lin" from Map<String, Integer> scores.

**Options:**
- **a · correct answer** `scores.get("Lin")` — role: `correct`; valid in: java. Map.get returns the value or null when the key is absent.
- **b** `scores["Lin"]` — role: `otherLanguageTwin`; valid in: kotlin. Bracket lookup is Kotlin Map syntax.
- **c** `scores.put("Lin", 0)` — role: `wrongReceiver`; valid in: none. put changes the map instead of simply reading it.
- **d** `scores.value("Lin")` — role: `nearMiss`; valid in: none. Map has no value(key) method.

**Remember:** Java Map.get reads; put updates. A missing key may produce null.

**Answer-card reference rows:**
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
- **a** `scores.get("Ada")` — role: `wrongReceiver`; valid in: java. Java Map uses get(key) to read a value.
- **b** `scores.getOrDefault("Lin", 0)` — role: `wrongReceiver`; valid in: java. Java Map supports a fallback value with getOrDefault.
- **c · correct answer** `scores["Ada"]` — role: `correct`; valid in: none. Java does not support bracket indexing on a Map.
- **d** `scores.containsKey("Ada")` — role: `otherLanguageTwin`; valid in: java. Java Map provides containsKey for key checks.

**Remember:** Map bracket notation is Kotlin; Java reads with get(key).

**Answer-card reference rows:**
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
- **a · correct answer** `scores["Ada"]` — role: `correct`; valid in: kotlin. Kotlin Map supports indexed lookup by key.
- **b** `scores.get("Ada")` — role: `otherLanguageTwin`; valid in: java, kotlin. This Java-style method also works through Kotlin Map interop.
- **c** `scores.set("Ada", 0)` — role: `wrongReceiver`; valid in: none. set updates a mutable map instead of reading this value.
- **d** `scores.getValue("Ada")` — role: `nearMiss`; valid in: none. getValue is not the reference row’s nullable lookup form.

**Remember:** Kotlin `map[key]` reads and may return null; assignment is a separate operation.

**Answer-card reference rows:**
- **kotlin:** Read value · `map[key]` · returns `V?` · example `scores["Ada"]`
- **java:** Read value · `map.get(key)` · returns `V` · example `scores.get("Ada")`

### 17. Kotlin · Read or update a map value

- **ID:** `syntax:collections:map-lookup:kotlin:05`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Kotlin: choose the most idiomatic update to mutable map scores at key "Ada".

**Options:**
- **a · correct answer** `scores["Ada"] = 98` — role: `correct`; valid in: kotlin. Bracket assignment updates the value for this key.
- **b** `scores.put("Ada", 98)` — role: `otherLanguageTwin`; valid in: kotlin, java. Java Map uses put; Kotlin can call it but assignment is idiomatic.
- **c** `scores.containsKey("Ada")` — role: `semanticTrap`; valid in: none. This checks membership without updating the value.
- **d** `scores["Ada"] == 98` — role: `nearMiss`; valid in: none. This compares values instead of assigning one.

**Remember:** Kotlin map[key] reads; map[key] = value updates a mutable map.

**Answer-card reference rows:**
- **kotlin:** Update mutable map · `map[key] = value` · returns `Unit (assignment)` · example `scores["Ada"] = 98`
- **java:** Update map · `map.put(key, value)` · returns `V (previous value)` · example `scores.put("Ada", 98);`

### 18. Java · Filter, map, or sort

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
- **a · correct answer** 2 — role: `correct`; valid in: not applicable. Only 3 and 5 satisfy n > 0.
- **b** 3 — role: `semanticTrap`; valid in: not applicable. Zero is not greater than zero.
- **c** Compile error: filter returns a List — role: `otherLanguageTwin`; valid in: not applicable. Java filter returns a Stream; count is a terminal operation.
- **d** 4 — role: `nearMiss`; valid in: not applicable. The filter excludes the negative and zero values.

**Remember:** A Java stream filter keeps matching values; count() consumes the stream.

**Answer-card reference rows:**
- **kotlin:** Filter values · `items.filter { predicate }` · returns `List<T>` · example `numbers.filter { it > 0 }`
- **java:** Filter values · `items.stream().filter(predicate).toList()` · returns `List<T>` · example `numbers.stream().filter(n -> n > 0).toList()`

### 19. Kotlin · Filter, map, or sort

- **ID:** `syntax:collections:transform-collections:kotlin:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Kotlin: return a new List containing only positive numbers.

**Options:**
- **a · correct answer** `numbers.filter { it > 0 }` — role: `correct`; valid in: kotlin. Kotlin filter returns a List directly.
- **b** `numbers.stream().filter(n -> n > 0).toList()` — role: `otherLanguageTwin`; valid in: java. This is the Java Stream pipeline form.
- **c** `numbers.sorted()` — role: `wrongReceiver`; valid in: none. sorted orders every value; it does not filter negatives.
- **d** `numbers.filter(n => n > 0)` — role: `nearMiss`; valid in: none. Kotlin uses a lambda arrow, not JavaScript’s =>.

**Remember:** Kotlin filter returns a List; Java stream filter needs a terminal step for a List.

**Answer-card reference rows:**
- **kotlin:** Filter values · `items.filter { predicate }` · returns `List<T>` · example `numbers.filter { it > 0 }`
- **java:** Filter values · `items.stream().filter(predicate).toList()` · returns `List<T>` · example `numbers.stream().filter(n -> n > 0).toList()`

### 20. Kotlin · Filter, map, or sort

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
- **a** `numbers.filter { it > 0 }` — role: `wrongReceiver`; valid in: kotlin. Kotlin filter takes a predicate lambda.
- **b** `numbers.map { it * 2 }` — role: `wrongReceiver`; valid in: kotlin. Kotlin map transforms each element.
- **c · correct answer** `numbers.filter(n -> n > 0)` — role: `correct`; valid in: none. The Java lambda arrow is invalid in Kotlin.
- **d** `numbers.sorted()` — role: `otherLanguageTwin`; valid in: kotlin. Kotlin sorted returns a sorted copy.

**Remember:** Kotlin lambdas use `{ parameter -> expression }`, not Java’s `->` inside parentheses.

**Answer-card reference rows:**
- **kotlin:** Filter values · `items.filter { predicate }` · returns `List<T>` · example `numbers.filter { it > 0 }`
- **java:** Filter values · `items.stream().filter(predicate).toList()` · returns `List<T>` · example `numbers.stream().filter(n -> n > 0).toList()`
- **kotlin:** Transform values · `items.map { transform }` · returns `List<R>` · example `numbers.map { it * 2 }`
- **java:** Transform values · `items.stream().map(transform).toList()` · returns `List<R>` · example `numbers.stream().map(n -> n * 2).toList()`
- **kotlin:** Sort values · `items.sorted()` · returns `List<T>` · example `numbers.sorted()`
- **java:** Sort values · `items.stream().sorted().toList()` · returns `List<T>` · example `numbers.stream().sorted().toList()`

### 21. Java · Filter, map, or sort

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
- **a · correct answer** `numbers.stream().sorted().toList()` — role: `correct`; valid in: java. Java streams need a terminal operation to materialize a List.
- **b** `numbers.sorted()` — role: `otherLanguageTwin`; valid in: kotlin. This is Kotlin’s collection extension.
- **c** `numbers.sort()` — role: `wrongReceiver`; valid in: none. List.sort mutates the receiver and does not return a new List.
- **d** `numbers.stream().sort().toList()` — role: `nearMiss`; valid in: none. Stream uses sorted(), not sort().

**Remember:** Java Stream.sorted is still a Stream until toList() is called.

**Answer-card reference rows:**
- **kotlin:** Sort values · `items.sorted()` · returns `List<T>` · example `numbers.sorted()`
- **java:** Sort values · `items.stream().sorted().toList()` · returns `List<T>` · example `numbers.stream().sorted().toList()`

### 22. Kotlin · Lists: Create read-only and mutable lists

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
- **a · correct answer** 2 — role: `correct`; valid in: not applicable. mutableListOf supports add, so the list now has two elements.
- **b** 1 — role: `semanticTrap`; valid in: not applicable. This would be true only if the list were not changed.
- **c** Compile error: val cannot be changed — role: `nearMiss`; valid in: not applicable. val prevents reassignment of the variable, not mutation of its mutable list.
- **d** UnsupportedOperationException — role: `otherLanguageTwin`; valid in: not applicable. That is a Java List.of mutation failure, not mutableListOf.

**Remember:** val fixes the reference; mutableListOf still allows list mutations.

**Answer-card reference rows:**
- **kotlin:** Mutable List · `mutableListOf(values)` · returns `MutableList<T>` · example `val names = mutableListOf("Ada", "Lin")`
- **java:** Mutable List · `new ArrayList<>(values)` · returns `ArrayList<T>` · example `var names = new ArrayList<>(List.of("Ada", "Lin"));`

### 23. Java · Lists: Create read-only and mutable lists

- **ID:** `syntax:collections:list-creation:java:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Java: create an empty mutable List<String> named names.

**Options:**
- **a · correct answer** `new ArrayList<>()` — role: `correct`; valid in: java. An empty ArrayList is mutable and can be assigned to List<String>.
- **b** `mutableListOf<String>()` — role: `otherLanguageTwin`; valid in: kotlin. This is Kotlin syntax for an empty mutable list.
- **c** `List.of()` — role: `wrongReceiver`; valid in: none. List.of is unmodifiable, not mutable.
- **d** `ArrayList.of()` — role: `nearMiss`; valid in: none. ArrayList does not provide a static of factory.

**Remember:** Java empty mutable List: new ArrayList<>(); Kotlin: mutableListOf<T>().

**Answer-card reference rows:**
- **kotlin:** Empty mutable List · `mutableListOf<T>()` · returns `MutableList<T>` · example `val names = mutableListOf<String>()`
- **java:** Empty mutable List · `new ArrayList<>()` · returns `ArrayList<T>` · example `List<String> names = new ArrayList<>();`

### 24. Java · Lists: Create read-only and mutable lists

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
- **a** `new ArrayList<>(List.of("Ada"))` — role: `wrongReceiver`; valid in: java. This copies immutable factory values into a mutable ArrayList.
- **b** `new ArrayList<>()` — role: `wrongReceiver`; valid in: java. This constructs an empty mutable ArrayList.
- **c · correct answer** `ArrayList.of("Ada")` — role: `correct`; valid in: none. ArrayList has no static of method.
- **d** `List.of("Ada")` — role: `otherLanguageTwin`; valid in: java. Java List.of is valid, but its result is unmodifiable.

**Remember:** The interface List has of(); the mutable implementation ArrayList uses a constructor.

**Answer-card reference rows:**
- **kotlin:** Mutable List · `mutableListOf(values)` · returns `MutableList<T>` · example `val names = mutableListOf("Ada", "Lin")`
- **java:** Mutable List · `new ArrayList<>(values)` · returns `ArrayList<T>` · example `var names = new ArrayList<>(List.of("Ada", "Lin"));`
- **kotlin:** Empty mutable List · `mutableListOf<T>()` · returns `MutableList<T>` · example `val names = mutableListOf<String>()`
- **java:** Empty mutable List · `new ArrayList<>()` · returns `ArrayList<T>` · example `List<String> names = new ArrayList<>();`

### 25. Kotlin · Lists: Create read-only and mutable lists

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
- **a · correct answer** `listOf("Ada", "Lin")` — role: `correct`; valid in: kotlin. Kotlin listOf creates a read-only List interface value.
- **b** `List.of("Ada", "Lin")` — role: `otherLanguageTwin`; valid in: java. This is the Java factory call.
- **c** `mutableListOf("Ada", "Lin")` — role: `wrongReceiver`; valid in: none. This is mutable, unlike the requested read-only List construction.
- **d** `readOnlyList("Ada", "Lin")` — role: `nearMiss`; valid in: none. Kotlin has no readOnlyList factory.

**Remember:** Kotlin listOf is read-only through its type; Java List.of is unmodifiable.

**Answer-card reference rows:**
- **kotlin:** Read-only List · `listOf(values)` · returns `List<T>` · example `val names = listOf("Ada", "Lin")`
- **java:** Unmodifiable List · `List.of(values)` · returns `List<T>` · example `var names = List.of("Ada", "Lin");`

### 26. Java · Lists: Read and update items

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
- **a · correct answer** Lin — role: `correct`; valid in: not applicable. List indexes start at zero, making index 1 the second value.
- **b** Ada — role: `semanticTrap`; valid in: not applicable. Index 0, not 1, is the first value.
- **c** null — role: `nearMiss`; valid in: not applicable. The requested index exists in this two-element list.
- **d** Compile error: use names[1] — role: `otherLanguageTwin`; valid in: not applicable. Java List uses get(index); brackets are Kotlin operator syntax.

**Remember:** Java List reads with get(index); Kotlin can use list[index].

**Answer-card reference rows:**
- **kotlin:** Read by index · `list[index]` · returns `T` · example `names[0]`
- **java:** Read by index · `list.get(index)` · returns `T` · example `names.get(0)`

### 27. Kotlin · Lists: Read and update items

- **ID:** `syntax:collections:list-access:kotlin:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** Yes

**Question:** Kotlin: read index safely and get null when it is outside the list.

**Options:**
- **a · correct answer** `names.getOrNull(index)` — role: `correct`; valid in: kotlin. getOrNull returns null when the index is invalid.
- **b** `index < names.size() ? names.get(index) : null` — role: `otherLanguageTwin`; valid in: java. This conditional guard is the Java-style approach.
- **c** `names[index]` — role: `semanticTrap`; valid in: none. This compiles but throws for an out-of-range index.
- **d** `names.safeGet(index)` — role: `nearMiss`; valid in: none. Kotlin List has getOrNull, not safeGet.

**Remember:** Kotlin getOrNull is safe; bracket access still throws for an invalid index.

**Answer-card reference rows:**
- **kotlin:** Read safely by index · `list.getOrNull(index)` · returns `T?` · example `names.getOrNull(5)`
- **java:** Read safely by index · `index < list.size() ? list.get(index) : null` · returns `T?` · example `int i = 5; String name = i < names.size() ? names.get(i) : null;`

### 28. Kotlin · Lists: Read and update items

- **ID:** `syntax:collections:list-access:kotlin:03`
- **Type:** chooseTool
- **Difficulty:** easy
- **Trap round:** No

**Question:** Kotlin: choose the most idiomatic way to replace names[0] with "Sam".

**Options:**
- **a · correct answer** `names[0] = "Sam"` — role: `correct`; valid in: kotlin. Kotlin MutableList supports indexed assignment.
- **b** `names.set(0, "Sam")` — role: `otherLanguageTwin`; valid in: java, kotlin. This Java-style call also works in Kotlin, but indexed assignment is idiomatic.
- **c** `names[0] == "Sam"` — role: `semanticTrap`; valid in: none. This compares the current item; it does not replace it.
- **d** `names.replaceAt(0, "Sam")` — role: `nearMiss`; valid in: none. MutableList has no replaceAt method.

**Remember:** Kotlin MutableList supports indexed assignment; read-only List does not.

**Answer-card reference rows:**
- **kotlin:** Replace at index · `list[index] = value` · returns `Unit (assignment)` · example `names[0] = "Sam"`
- **java:** Replace at index · `list.set(index, value)` · returns `T (previous value)` · example `names.set(0, "Sam");`

### 29. Java · Lists: Read and update items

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
- **a · correct answer** `index < names.size() ? names.get(index) : null` — role: `correct`; valid in: java. The bounds check prevents get from receiving an invalid index.
- **b** `names.getOrNull(index)` — role: `otherLanguageTwin`; valid in: kotlin. getOrNull is a Kotlin extension, not a Java List method.
- **c** `names.get(5)` — role: `semanticTrap`; valid in: none. This compiles but throws when index 5 is outside the list.
- **d** `names[index] ?: null` — role: `nearMiss`; valid in: none. Java does not use Kotlin indexing or Elvis syntax.

**Remember:** Java needs an explicit size guard; Kotlin offers getOrNull(index).

**Answer-card reference rows:**
- **kotlin:** Read safely by index · `list.getOrNull(index)` · returns `T?` · example `names.getOrNull(5)`
- **java:** Read safely by index · `index < list.size() ? list.get(index) : null` · returns `T?` · example `int i = 5; String name = i < names.size() ? names.get(i) : null;`

### 30. Kotlin · Lists: Find items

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
- **a · correct answer** Ada — role: `correct`; valid in: not applicable. firstOrNull returns the first matching element in iteration order.
- **b** Amy — role: `semanticTrap`; valid in: not applicable. Amy also matches, but Ada appears first.
- **c** Lin — role: `nearMiss`; valid in: not applicable. Lin does not satisfy startsWith("A").
- **d** Compile error: use findFirst() — role: `otherLanguageTwin`; valid in: not applicable. findFirst is a Java Stream operation, not Kotlin List search.

**Remember:** firstOrNull returns the first match, not every match or the last one.

**Answer-card reference rows:**
- **kotlin:** Find first matching item · `list.firstOrNull { predicate }` · returns `T?` · example `names.firstOrNull { it.startsWith("A") }`
- **java:** Find first matching item · `list.stream().filter(predicate).findFirst()` · returns `Optional<T>` · example `names.stream().filter(name -> name.startsWith("A")).findFirst()`

### 31. Java · Lists: Find items

- **ID:** `syntax:collections:list-search:java:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Java: get the first name starting with A as an Optional.

**Options:**
- **a · correct answer** `names.stream().filter(n -> n.startsWith("A")).findFirst()` — role: `correct`; valid in: java. The stream filter narrows values and findFirst returns Optional.
- **b** `names.firstOrNull { it.startsWith("A") }` — role: `otherLanguageTwin`; valid in: kotlin. This is Kotlin collection syntax.
- **c** `names.indexOf("A")` — role: `wrongReceiver`; valid in: none. indexOf searches for the exact value "A", not a predicate.
- **d** `names.stream().first(n -> n.startsWith("A"))` — role: `nearMiss`; valid in: none. Java Stream has findFirst, not first(predicate).

**Remember:** Java predicate search: stream → filter → findFirst; the result is Optional.

**Answer-card reference rows:**
- **kotlin:** Find first matching item · `list.firstOrNull { predicate }` · returns `T?` · example `names.firstOrNull { it.startsWith("A") }`
- **java:** Find first matching item · `list.stream().filter(predicate).findFirst()` · returns `Optional<T>` · example `names.stream().filter(name -> name.startsWith("A")).findFirst()`

### 32. Java · Lists: Find items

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
- **a** `names.contains("Ada")` — role: `wrongReceiver`; valid in: java. Java List can check for an exact value.
- **b** `names.indexOf("Ada")` — role: `wrongReceiver`; valid in: java. Java List can return the index of an exact value.
- **c · correct answer** `names.firstOrNull(n -> n.startsWith("A"))` — role: `correct`; valid in: none. firstOrNull is Kotlin syntax, not a Java method.
- **d** `names.stream().filter(n -> n.startsWith("A")).findFirst()` — role: `otherLanguageTwin`; valid in: java. This is a Java Stream search pipeline.

**Remember:** Kotlin has firstOrNull; Java Stream uses filter(...).findFirst().

**Answer-card reference rows:**
- **kotlin:** Check for a value · `value in list` · returns `Boolean` · example `"Ada" in names`
- **java:** Check for a value · `list.contains(value)` · returns `boolean` · example `names.contains("Ada")`
- **kotlin:** Find first matching item · `list.firstOrNull { predicate }` · returns `T?` · example `names.firstOrNull { it.startsWith("A") }`
- **java:** Find first matching item · `list.stream().filter(predicate).findFirst()` · returns `Optional<T>` · example `names.stream().filter(name -> name.startsWith("A")).findFirst()`

### 33. Kotlin · Lists: Find items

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
- **a · correct answer** `names.firstOrNull { it.startsWith("A") }` — role: `correct`; valid in: kotlin. Kotlin firstOrNull returns the first matching value or null.
- **b** `names.stream().filter(n -> n.startsWith("A")).findFirst()` — role: `otherLanguageTwin`; valid in: java. This is the Java Stream expression from the prompt.
- **c** `names.indexOf("A")` — role: `wrongReceiver`; valid in: none. This searches for the exact String "A", not a prefix.
- **d** `names.first { it == "A" }` — role: `nearMiss`; valid in: none. This changes the predicate and throws if no exact match exists.

**Remember:** Kotlin firstOrNull is safe when no match exists; Java findFirst returns Optional.

**Answer-card reference rows:**
- **kotlin:** Find first matching item · `list.firstOrNull { predicate }` · returns `T?` · example `names.firstOrNull { it.startsWith("A") }`
- **java:** Find first matching item · `list.stream().filter(predicate).findFirst()` · returns `Optional<T>` · example `names.stream().filter(name -> name.startsWith("A")).findFirst()`

### 34. Kotlin · Lists: Find items

- **ID:** `syntax:collections:list-search:kotlin:05`
- **Type:** predict
- **Difficulty:** easy
- **Trap round:** No

**Question:** What index does indexOf return for Ada?

**kotlin snippet:**

```kotlin
val names = listOf("Lin", "Ada", "Amy")
println(names.indexOf("Ada"))
```

**Options:**
- **a · correct answer** 1 — role: `correct`; valid in: not applicable. List indexes are zero-based, so Ada is at index 1.
- **b** 2 — role: `semanticTrap`; valid in: not applicable. The index starts at zero; Ada is the second item.
- **c** -1 — role: `nearMiss`; valid in: not applicable. indexOf returns -1 only when the value is absent.
- **d** Compile error: use indexOf() — role: `otherLanguageTwin`; valid in: not applicable. Kotlin List provides indexOf(value).

**Remember:** indexOf returns a zero-based position, or -1 when no item matches.

**Answer-card reference rows:**
- **kotlin:** Find value index · `list.indexOf(value)` · returns `Int` · example `names.indexOf("Ada")`
- **java:** Find value index · `list.indexOf(value)` · returns `int` · example `names.indexOf("Ada")`

### 35. Java · Lists: Add and remove items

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
- **a · correct answer** [10, 30] — role: `correct`; valid in: not applicable. The int literal selects remove(int index), removing index 1.
- **b** [10, 20, 30] — role: `otherLanguageTwin`; valid in: not applicable. Kotlin remove(1) searches for the value 1 instead of an index.
- **c** [20, 30] — role: `semanticTrap`; valid in: not applicable. Index 1 is the second element; index 0 would remove 10.
- **d** Compile error: remove needs Integer.valueOf(1) — role: `nearMiss`; valid in: not applicable. Java List has a valid remove(int index) overload.

**Remember:** Java List<Integer>.remove(1) chooses the index overload for an int literal.

**Answer-card reference rows:**
- **kotlin:** Add to end · `list.add(value)` · returns `Boolean` · example `names.add("Sam")`
- **java:** Add to end · `list.add(value)` · returns `boolean` · example `names.add("Sam");`
- **kotlin:** Remove by value · `list.remove(value)` · returns `Boolean` · example `names.remove("Lin")`
- **java:** Remove by value · `list.remove(value)` · returns `boolean` · example `names.remove("Lin");`
- **kotlin:** Remove and return by index · `list.removeAt(index)` · returns `T` · example `val removed = names.removeAt(0)`
- **java:** Remove and return by index · `list.remove(index)` · returns `T` · example `String removed = names.remove(0);`

### 36. Kotlin · Lists: Add and remove items

- **ID:** `syntax:collections:list-modify:kotlin:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** Yes

**Question:** Kotlin: remove and return the item at index 1 from MutableList<String> names.

**Options:**
- **a · correct answer** `names.removeAt(1)` — role: `correct`; valid in: kotlin. removeAt removes by index and returns the removed element.
- **b** `names.remove(1)` — role: `otherLanguageTwin`; valid in: java. Java List uses remove(int) for index; Kotlin remove(value) removes a value.
- **c** `names.remove("1")` — role: `wrongReceiver`; valid in: none. This searches for the String value "1", not position 1.
- **d** `names.deleteAt(1)` — role: `nearMiss`; valid in: none. Kotlin MutableList has removeAt, not deleteAt.

**Remember:** Kotlin separates remove(value) from removeAt(index).

**Answer-card reference rows:**
- **kotlin:** Remove and return by index · `list.removeAt(index)` · returns `T` · example `val removed = names.removeAt(0)`
- **java:** Remove and return by index · `list.remove(index)` · returns `T` · example `String removed = names.remove(0);`

### 37. Kotlin · Lists: Add and remove items

- **ID:** `syntax:collections:list-modify:kotlin:03`
- **Type:** chooseTool
- **Difficulty:** easy
- **Trap round:** No

**Question:** Kotlin: insert "Sam" at index 0 of MutableList<String> names.

**Options:**
- **a · correct answer** `names.add(0, "Sam")` — role: `correct`; valid in: kotlin, java. The indexed overload inserts before the current item at index 0.
- **b** `names.add("Sam")` — role: `semanticTrap`; valid in: none. This appends at the end instead of inserting at index 0.
- **c** `names.set(0, "Sam")` — role: `wrongReceiver`; valid in: none. set replaces an existing item and does not insert one.
- **d** `names.insert(0, "Sam")` — role: `nearMiss`; valid in: none. MutableList uses add(index, value), not insert.

**Remember:** Kotlin MutableList.add(index, value) inserts before the current element at that index.

**Answer-card reference rows:**
- **kotlin:** Insert at index · `list.add(index, value)` · returns `Unit` · example `names.add(0, "Sam")`
- **java:** Insert at index · `list.add(index, value)` · returns `void` · example `names.add(0, "Sam");`

### 38. Java · Lists: Add and remove items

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
- **a · correct answer** `names.remove(0)` — role: `correct`; valid in: java. On List<String>, Java remove(int) removes and returns the indexed item.
- **b** `names.removeAt(0)` — role: `otherLanguageTwin`; valid in: kotlin. removeAt is Kotlin List syntax.
- **c** `names.remove(Integer.valueOf(0))` — role: `wrongReceiver`; valid in: none. That asks Java to remove the value 0, not the item at index 0.
- **d** `names.delete(0)` — role: `nearMiss`; valid in: none. Java List has no delete method.

**Remember:** Kotlin says removeAt(index); Java overloads remove(index) and remove(value).

**Answer-card reference rows:**
- **kotlin:** Remove and return by index · `list.removeAt(index)` · returns `T` · example `val removed = names.removeAt(0)`
- **java:** Remove and return by index · `list.remove(index)` · returns `T` · example `String removed = names.remove(0);`

### 39. Kotlin · Lists: Transform and join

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
- **a · correct answer** [3, 1, 2] — role: `correct`; valid in: not applicable. sorted() returns a new sorted List and leaves values unchanged.
- **b** [1, 2, 3] — role: `semanticTrap`; valid in: not applicable. This would be the receiver after an in-place sort.
- **c** Compile error: sorted requires a comparator — role: `nearMiss`; valid in: not applicable. Comparable values can use sorted() without an explicit comparator.
- **d** Changed in place: 1, 2, 3 — role: `otherLanguageTwin`; valid in: not applicable. Java List.sort mutates its receiver; Kotlin sorted returns a copy.

**Remember:** Kotlin sorted() returns a new list; Java List.sort mutates its receiver.

**Answer-card reference rows:**
- **kotlin:** Filter items · `list.filter { predicate }` · returns `List<T>` · example `names.filter { it.length > 3 }`
- **java:** Filter items · `list.stream().filter(predicate).toList()` · returns `List<T>` · example `names.stream().filter(name -> name.length() > 3).toList()`
- **kotlin:** Remove duplicates · `list.distinct()` · returns `List<T>` · example `names.distinct()`
- **java:** Remove duplicates · `list.stream().distinct().toList()` · returns `List<T>` · example `names.stream().distinct().toList()`

### 40. Java · Lists: Transform and join

- **ID:** `syntax:collections:list-operations:java:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Java: join List<String> names with comma-space between values.

**Options:**
- **a · correct answer** `String.join(", ", names)` — role: `correct`; valid in: java. String.join accepts a delimiter followed by the values.
- **b** `names.joinToString(", ")` — role: `otherLanguageTwin`; valid in: kotlin. joinToString is Kotlin collection syntax.
- **c** `names.join(", ")` — role: `wrongReceiver`; valid in: none. Java List has no join method.
- **d** `String.concat(", ", names)` — role: `nearMiss`; valid in: none. String.concat accepts one String, not a delimiter and collection.

**Remember:** Java uses String.join(delimiter, values); Kotlin uses list.joinToString(delimiter).

**Answer-card reference rows:**
- **kotlin:** Join as text · `list.joinToString(separator)` · returns `String` · example `names.joinToString(", ")`
- **java:** Join as text · `String.join(separator, list)` · returns `String` · example `String.join(", ", names)`

### 41. Kotlin · Lists: Transform and join

- **ID:** `syntax:collections:list-operations:kotlin:03`
- **Type:** chooseTool
- **Difficulty:** easy
- **Trap round:** No

**Question:** Kotlin: which expression maps each name to uppercase using the implicit lambda parameter?

**Options:**
- **a · correct answer** `names.map { it.uppercase() }` — role: `correct`; valid in: kotlin. map transforms each name; it is Kotlin's implicit lambda parameter.
- **b** `names.stream().map(String::toUpperCase).toList()` — role: `otherLanguageTwin`; valid in: java. This Java Stream chain maps each element to uppercase.
- **c** `names.filter { it.uppercase() }` — role: `wrongReceiver`; valid in: none. filter requires a Boolean predicate, not a transformed String.
- **d** `names.uppercase()` — role: `nearMiss`; valid in: none. uppercase applies to a String, not to the List itself.

**Remember:** Kotlin map transforms every element and returns a new List.

**Answer-card reference rows:**
- **kotlin:** Transform items · `list.map { transform }` · returns `List<R>` · example `names.map { it.uppercase() }`
- **java:** Transform items · `list.stream().map(transform).toList()` · returns `List<R>` · example `names.stream().map(String::toUpperCase).toList()`

### 42. Kotlin · Lists: Transform and join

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
- **a · correct answer** `names.joinToString(", ")` — role: `correct`; valid in: kotlin. Kotlin collection joinToString uses the separator as its argument.
- **b** `String.join(", ", names)` — role: `otherLanguageTwin`; valid in: java. This is the Java static method from the prompt.
- **c** `names.join(", ")` — role: `wrongReceiver`; valid in: none. Kotlin List has no join method.
- **d** `names.toString(", ")` — role: `nearMiss`; valid in: none. toString does not accept a separator argument.

**Remember:** Kotlin collection.joinToString(separator) returns one String.

**Answer-card reference rows:**
- **kotlin:** Join as text · `list.joinToString(separator)` · returns `String` · example `names.joinToString(", ")`
- **java:** Join as text · `String.join(separator, list)` · returns `String` · example `String.join(", ", names)`

### 43. Java · Sets: Create read-only, mutable, and hash sets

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
- **a · correct answer** Compiles, then throws UnsupportedOperationException — role: `correct`; valid in: not applicable. Set.of creates an unmodifiable Set whose add call fails at runtime.
- **b** Compile error: Set has no add method — role: `otherLanguageTwin`; valid in: not applicable. Kotlin setOf exposes a read-only Set without add at compile time.
- **c** Compiles and tags gains "swift" — role: `semanticTrap`; valid in: not applicable. Use a mutable HashSet if Java code needs to add values.
- **d** Compiles; add returns false and does nothing — role: `nearMiss`; valid in: not applicable. Unmodifiable Set mutation throws instead of quietly returning false.

**Remember:** Java Set.of rejects mutation at runtime; Kotlin setOf exposes a read-only type.

**Answer-card reference rows:**
- **kotlin:** Read-only Set · `setOf(values)` · returns `Set<T>` · example `val tags = setOf("kotlin", "java")`
- **java:** Unmodifiable Set · `Set.of(values)` · returns `Set<T>` · example `var tags = Set.of("kotlin", "java");`
- **kotlin:** Mutable Set · `mutableSetOf(values)` · returns `MutableSet<T>` · example `val tags = mutableSetOf("kotlin", "java")`
- **java:** Mutable Set · `new HashSet<>(values)` · returns `HashSet<T>` · example `var tags = new HashSet<>(Set.of("kotlin", "java"));`

### 44. Kotlin · Sets: Create read-only, mutable, and hash sets

- **ID:** `syntax:collections:set-creation:kotlin:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Kotlin: create a mutable HashSet from the values "kotlin" and "java".

**Options:**
- **a · correct answer** `hashSetOf("kotlin", "java")` — role: `correct`; valid in: kotlin. hashSetOf creates a mutable HashSet.
- **b** `new HashSet<>(Set.of("kotlin", "java"))` — role: `otherLanguageTwin`; valid in: java. This constructor form is Java syntax.
- **c** `setOf("kotlin", "java")` — role: `wrongReceiver`; valid in: none. setOf returns a read-only Set, not the requested HashSet.
- **d** `hashSet("kotlin", "java")` — role: `nearMiss`; valid in: none. Kotlin factory name is hashSetOf.

**Remember:** Kotlin hashSetOf creates a mutable HashSet; setOf is read-only.

**Answer-card reference rows:**
- **kotlin:** HashSet · `hashSetOf(values)` · returns `HashSet<T>` · example `val tags = hashSetOf("kotlin", "java")`
- **java:** Empty HashSet · `new HashSet<>()` · returns `HashSet<T>` · example `Set<String> tags = new HashSet<>();`

### 45. Kotlin · Sets: Create read-only, mutable, and hash sets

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
- **a** `immutable.contains("java")` — role: `wrongReceiver`; valid in: kotlin. A read-only Set supports lookup.
- **b** `mutable.add("java")` — role: `wrongReceiver`; valid in: kotlin. MutableSet supports add.
- **c · correct answer** `immutable.add("swift")` — role: `correct`; valid in: none. Set from setOf has no mutation method in its read-only type.
- **d** `mutable.remove("kotlin")` — role: `otherLanguageTwin`; valid in: kotlin. Kotlin MutableSet supports remove by value.

**Remember:** Set lookup works on either Set; add/remove need MutableSet.

**Answer-card reference rows:**
- **kotlin:** Read-only Set · `setOf(values)` · returns `Set<T>` · example `val tags = setOf("kotlin", "java")`
- **java:** Unmodifiable Set · `Set.of(values)` · returns `Set<T>` · example `var tags = Set.of("kotlin", "java");`
- **kotlin:** Mutable Set · `mutableSetOf(values)` · returns `MutableSet<T>` · example `val tags = mutableSetOf("kotlin", "java")`
- **java:** Mutable Set · `new HashSet<>(values)` · returns `HashSet<T>` · example `var tags = new HashSet<>(Set.of("kotlin", "java"));`

### 46. Kotlin · Sets: Create read-only, mutable, and hash sets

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
- **a · correct answer** `setOf("kotlin", "java")` — role: `correct`; valid in: kotlin. Kotlin setOf creates a read-only Set interface value.
- **b** `Set.of("kotlin", "java")` — role: `otherLanguageTwin`; valid in: java. This is Java factory syntax.
- **c** `mutableSetOf("kotlin", "java")` — role: `wrongReceiver`; valid in: none. This asks for a mutable collection instead.
- **d** `readOnlySet("kotlin", "java")` — role: `nearMiss`; valid in: none. Kotlin has no readOnlySet factory.

**Remember:** Kotlin setOf is read-only by type; Java Set.of is unmodifiable at runtime.

**Answer-card reference rows:**
- **kotlin:** Read-only Set · `setOf(values)` · returns `Set<T>` · example `val tags = setOf("kotlin", "java")`
- **java:** Unmodifiable Set · `Set.of(values)` · returns `Set<T>` · example `var tags = Set.of("kotlin", "java");`

### 47. Kotlin · Sets: Check, add, and remove values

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
- **a · correct answer** true — role: `correct`; valid in: not applicable. The Set contains the value "java".
- **b** false — role: `semanticTrap`; valid in: not applicable. Membership checks values, not positions.
- **c** Compile error: use contains() — role: `otherLanguageTwin`; valid in: not applicable. Kotlin supports in; Java commonly calls contains(value).
- **d** Runtime error: UnsupportedOperationException — role: `nearMiss`; valid in: not applicable. Read-only Set membership is allowed; only mutation is restricted.

**Remember:** Set membership is read-only; it works on both mutable and read-only sets.

**Answer-card reference rows:**
- **kotlin:** Check for a value · `value in set` · returns `Boolean` · example `"kotlin" in tags`
- **java:** Check for a value · `set.contains(value)` · returns `boolean` · example `tags.contains("kotlin")`

### 48. Java · Sets: Check, add, and remove values

- **ID:** `syntax:collections:set-operations:java:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Java: check whether Set<String> tags contains "kotlin".

**Options:**
- **a · correct answer** `tags.contains("kotlin")` — role: `correct`; valid in: java. Java Set uses contains(value) for membership.
- **b** `"kotlin" in tags` — role: `otherLanguageTwin`; valid in: kotlin. The in operator is Kotlin syntax.
- **c** `tags.containsKey("kotlin")` — role: `wrongReceiver`; valid in: none. containsKey belongs to Map, not Set.
- **d** `tags.has("kotlin")` — role: `nearMiss`; valid in: none. Java Set does not define has.

**Remember:** Set uses contains(value); Map uses containsKey(key).

**Answer-card reference rows:**
- **kotlin:** Check for a value · `value in set` · returns `Boolean` · example `"kotlin" in tags`
- **java:** Check for a value · `set.contains(value)` · returns `boolean` · example `tags.contains("kotlin")`

### 49. Java · Sets: Check, add, and remove values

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
- **a** `tags.contains("java")` — role: `wrongReceiver`; valid in: java. Set contains is the standard membership check.
- **b** `tags.add("swift")` — role: `wrongReceiver`; valid in: java. This compiles, though it throws on an unmodifiable Set.of result.
- **c · correct answer** `"java" in tags` — role: `correct`; valid in: none. Java has no in membership operator.
- **d** `tags.remove("java")` — role: `otherLanguageTwin`; valid in: java. This is valid Java Set syntax, but mutation may throw for Set.of.

**Remember:** Java membership uses contains(value), not Kotlin’s in operator.

**Answer-card reference rows:**
- **kotlin:** Check for a value · `value in set` · returns `Boolean` · example `"kotlin" in tags`
- **java:** Check for a value · `set.contains(value)` · returns `boolean` · example `tags.contains("kotlin")`

### 50. Java · Sets: Check, add, and remove values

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
- **a · correct answer** `tags.contains("kotlin")` — role: `correct`; valid in: java. Java Set membership uses contains(value).
- **b** `"kotlin" in tags` — role: `otherLanguageTwin`; valid in: kotlin. This is Kotlin operator syntax.
- **c** `tags.containsKey("kotlin")` — role: `wrongReceiver`; valid in: none. containsKey belongs to Map.
- **d** `tags.has("kotlin")` — role: `nearMiss`; valid in: none. Java Set has no has method.

**Remember:** Kotlin `value in set` maps to Java `set.contains(value)`.

**Answer-card reference rows:**
- **kotlin:** Check for a value · `value in set` · returns `Boolean` · example `"kotlin" in tags`
- **java:** Check for a value · `set.contains(value)` · returns `boolean` · example `tags.contains("kotlin")`
- **kotlin:** Add to mutable Set · `set.add(value)` · returns `Boolean` · example `tags.add("java")`
- **java:** Add to Set · `set.add(value)` · returns `boolean` · example `tags.add("java");`
- **kotlin:** Remove from mutable Set · `set.remove(value)` · returns `Boolean` · example `tags.remove("java")`
- **java:** Remove from Set · `set.remove(value)` · returns `boolean` · example `tags.remove("java");`

### 51. Java · Sets: Combine and compare sets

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
- **a · correct answer** 3 — role: `correct`; valid in: not applicable. addAll mutates first and duplicate "b" is stored only once.
- **b** 2 — role: `semanticTrap`; valid in: not applicable. This would be the size if first had not been mutated.
- **c** 4 — role: `nearMiss`; valid in: not applicable. A Set removes duplicates, so "b" is not added twice.
- **d** Compile error: addAll returns a new Set — role: `otherLanguageTwin`; valid in: not applicable. Kotlin union returns a new Set; Java addAll mutates its receiver.

**Remember:** Java addAll mutates the receiver; Kotlin union returns a new Set.

**Answer-card reference rows:**
- **kotlin:** Union · `first union second` · returns `Set<T>` · example `firstTags union secondTags`
- **java:** Union into first Set · `first.addAll(second)` · returns `boolean` · example `firstTags.addAll(secondTags);`

### 52. Kotlin · Sets: Combine and compare sets

- **ID:** `syntax:collections:set-algebra:kotlin:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Kotlin: return a new Set containing values from either first or second.

**Options:**
- **a · correct answer** `first union second` — role: `correct`; valid in: kotlin. Kotlin union returns a new Set without mutating first.
- **b** `first.addAll(second)` — role: `otherLanguageTwin`; valid in: java. Java Set addAll mutates the receiver and returns Boolean.
- **c** `first intersect second` — role: `wrongReceiver`; valid in: none. Intersection keeps only values present in both sets.
- **d** `first.merge(second)` — role: `nearMiss`; valid in: none. Kotlin Set has no merge operation.

**Remember:** Kotlin union builds a result; Java addAll changes the receiver.

**Answer-card reference rows:**
- **kotlin:** Union · `first union second` · returns `Set<T>` · example `firstTags union secondTags`
- **java:** Union into first Set · `first.addAll(second)` · returns `boolean` · example `firstTags.addAll(secondTags);`

### 53. Kotlin · Sets: Combine and compare sets

- **ID:** `syntax:collections:set-algebra:kotlin:03`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Kotlin: which is the most idiomatic way to return a new Set shared by a and b?

**Options:**
- **a · correct answer** `a intersect b` — role: `correct`; valid in: kotlin. Kotlin intersect returns a new Set containing shared values.
- **b** `a.stream().filter(b::contains).collect(Collectors.toSet())` — role: `otherLanguageTwin`; valid in: java. Java Streams can collect matching elements into a new Set.
- **c** `a union b` — role: `wrongReceiver`; valid in: none. Union keeps values from either Set, not only shared values.
- **d** `a.intersect(b)` — role: `nearMiss`; valid in: kotlin. The method-call form works too; Kotlin conventionally uses the infix form here.

**Remember:** intersect returns a new Set containing only shared values.

**Answer-card reference rows:**
- **kotlin:** Intersection · `first intersect second` · returns `Set<T>` · example `firstTags intersect secondTags`
- **java:** Intersection in first Set · `first.retainAll(second)` · returns `boolean` · example `firstTags.retainAll(secondTags);`

### 54. Kotlin · Sets: Combine and compare sets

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
- **a · correct answer** `first intersect second` — role: `correct`; valid in: kotlin. Kotlin intersect returns a new Set and leaves first unchanged.
- **b** `first.retainAll(second)` — role: `otherLanguageTwin`; valid in: java. This Java method mutates first.
- **c** `first union second` — role: `wrongReceiver`; valid in: none. Union keeps values from either Set, not only common values.
- **d** `first.intersectInPlace(second)` — role: `nearMiss`; valid in: none. Kotlin Set has no intersectInPlace method.

**Remember:** Kotlin intersect is non-mutating; Java retainAll mutates its receiver.

**Answer-card reference rows:**
- **kotlin:** Intersection · `first intersect second` · returns `Set<T>` · example `firstTags intersect secondTags`
- **java:** Intersection in first Set · `first.retainAll(second)` · returns `boolean` · example `firstTags.retainAll(secondTags);`
- **kotlin:** Difference · `first subtract second` · returns `Set<T>` · example `firstTags subtract secondTags`
- **java:** Difference from first Set · `first.removeAll(second)` · returns `boolean` · example `firstTags.removeAll(secondTags);`

### 55. Kotlin · Maps and HashMaps: Create read-only and mutable maps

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
- **a · correct answer** Compile error: Map is read-only — role: `correct`; valid in: not applicable. mapOf returns a read-only Map type that cannot be assigned into.
- **b** Compiles; Lin maps to 80 — role: `semanticTrap`; valid in: not applicable. Use mutableMapOf when the map needs updates.
- **c** Compiles, then throws UnsupportedOperationException — role: `otherLanguageTwin`; valid in: not applicable. That is Java Map.of mutation behavior at runtime.
- **d** Compiles; assignment returns null — role: `nearMiss`; valid in: not applicable. The assignment is rejected at compile time for this Map type.

**Remember:** Kotlin mapOf is read-only by type; Java Map.of is unmodifiable at runtime.

**Answer-card reference rows:**
- **kotlin:** Read-only Map · `mapOf(key to value)` · returns `Map<K, V>` · example `val scores = mapOf("Ada" to 95)`
- **java:** Unmodifiable Map · `Map.of(key, value)` · returns `Map<K, V>` · example `var scores = Map.of("Ada", 95);`
- **kotlin:** Mutable Map · `mutableMapOf(key to value)` · returns `MutableMap<K, V>` · example `val scores = mutableMapOf("Ada" to 95)`
- **java:** Mutable Map · `new HashMap<>(source)` · returns `HashMap<K, V>` · example `var scores = new HashMap<>(Map.of("Ada", 95));`

### 56. Java · Maps and HashMaps: Create read-only and mutable maps

- **ID:** `syntax:collections:map-creation:java:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Java: create a mutable HashMap copy of Map.of("Ada", 95).

**Options:**
- **a · correct answer** `new HashMap<>(Map.of("Ada", 95))` — role: `correct`; valid in: java. HashMap copies the entries into a mutable map.
- **b** `hashMapOf("Ada" to 95)` — role: `otherLanguageTwin`; valid in: kotlin. This is Kotlin HashMap factory syntax.
- **c** `Map.of("Ada", 95)` — role: `wrongReceiver`; valid in: none. Map.of creates an unmodifiable map, not a mutable HashMap copy.
- **d** `HashMap.of("Ada", 95)` — role: `nearMiss`; valid in: none. HashMap has no static of factory.

**Remember:** Java copies Map.of into new HashMap when later updates are required.

**Answer-card reference rows:**
- **kotlin:** Mutable Map · `mutableMapOf(key to value)` · returns `MutableMap<K, V>` · example `val scores = mutableMapOf("Ada" to 95)`
- **java:** Mutable Map · `new HashMap<>(source)` · returns `HashMap<K, V>` · example `var scores = new HashMap<>(Map.of("Ada", 95));`

### 57. Java · Maps and HashMaps: Create read-only and mutable maps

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
- **a** `Map.of("Ada", 95)` — role: `wrongReceiver`; valid in: java. Map.of is a valid unmodifiable map factory.
- **b** `new HashMap<>(Map.of("Ada", 95))` — role: `wrongReceiver`; valid in: java. This creates a mutable copy.
- **c · correct answer** `HashMap.of("Ada", 95)` — role: `correct`; valid in: none. HashMap does not define a static of factory.
- **d** `new HashMap<>()` — role: `otherLanguageTwin`; valid in: java. This is a valid Java empty mutable map constructor.

**Remember:** Map.of is a factory on the interface; HashMap is constructed with new.

**Answer-card reference rows:**
- **kotlin:** Read-only Map · `mapOf(key to value)` · returns `Map<K, V>` · example `val scores = mapOf("Ada" to 95)`
- **java:** Unmodifiable Map · `Map.of(key, value)` · returns `Map<K, V>` · example `var scores = Map.of("Ada", 95);`
- **kotlin:** Mutable Map · `mutableMapOf(key to value)` · returns `MutableMap<K, V>` · example `val scores = mutableMapOf("Ada" to 95)`
- **java:** Mutable Map · `new HashMap<>(source)` · returns `HashMap<K, V>` · example `var scores = new HashMap<>(Map.of("Ada", 95));`

### 58. Java · Maps and HashMaps: Create read-only and mutable maps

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
- **a · correct answer** `new HashMap<>(Map.of("Ada", 95))` — role: `correct`; valid in: java. The constructor copies entries into a mutable Java HashMap.
- **b** `hashMapOf("Ada" to 95)` — role: `otherLanguageTwin`; valid in: kotlin. This is Kotlin factory and pair syntax.
- **c** `Map.of("Ada", 95)` — role: `wrongReceiver`; valid in: none. Map.of creates an unmodifiable map, not the requested mutable HashMap.
- **d** `HashMap.of("Ada", 95)` — role: `nearMiss`; valid in: none. HashMap has no of factory.

**Remember:** Kotlin hashMapOf is mutable; Java copies Map.of into a HashMap.

**Answer-card reference rows:**
- **kotlin:** HashMap · `hashMapOf(key to value)` · returns `HashMap<K, V>` · example `val scores = hashMapOf("Ada" to 95)`
- **java:** Empty HashMap · `new HashMap<>()` · returns `HashMap<K, V>` · example `Map<String, Integer> scores = new HashMap<>();`

### 59. Java · Maps and HashMaps: Read and update values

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
- **a · correct answer** 0 — role: `correct`; valid in: not applicable. getOrDefault returns the supplied fallback for an absent key.
- **b** null — role: `semanticTrap`; valid in: not applicable. That is the usual result of get(key), not getOrDefault here.
- **c** 95 — role: `nearMiss`; valid in: not applicable. 95 belongs to a different key and is not the fallback.
- **d** Compile error: Map has no default lookup — role: `otherLanguageTwin`; valid in: not applicable. Java Map defines getOrDefault(key, defaultValue).

**Remember:** Java getOrDefault gives an explicit fallback; plain get may return null.

**Answer-card reference rows:**
- **kotlin:** Read value · `map[key]` · returns `V?` · example `scores["Ada"]`
- **java:** Read value · `map.get(key)` · returns `V` · example `scores.get("Ada")`
- **kotlin:** Read with a default · `map.getOrDefault(key, default)` · returns `V` · example `scores.getOrDefault("Lin", 0)`
- **java:** Read with a default · `map.getOrDefault(key, default)` · returns `V` · example `scores.getOrDefault("Lin", 0)`
- **kotlin:** Insert or replace · `map[key] = value` · returns `Unit (assignment)` · example `scores["Ada"] = 98`
- **java:** Insert or replace · `map.put(key, value)` · returns `V (previous value)` · example `scores.put("Ada", 98);`

### 60. Kotlin · Maps and HashMaps: Read and update values

- **ID:** `syntax:collections:map-operations:kotlin:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Kotlin: use the most idiomatic get-or-create form for "Lin", inserting 0 only when missing.

**Options:**
- **a · correct answer** `scores.getOrPut("Lin") { 0 }` — role: `correct`; valid in: kotlin. getOrPut returns an existing value or stores the default.
- **b** `scores.putIfAbsent("Lin", 0)` — role: `otherLanguageTwin`; valid in: java, kotlin. This Java-style method works through Kotlin interop; getOrPut is idiomatic.
- **c** `scores["Lin"] = 0` — role: `semanticTrap`; valid in: none. This overwrites an existing value instead of keeping it.
- **d** `scores.getOrCreate("Lin", 0)` — role: `nearMiss`; valid in: none. Kotlin MutableMap has getOrPut, not getOrCreate.

**Remember:** getOrPut preserves an existing value and creates only when needed.

**Answer-card reference rows:**
- **kotlin:** Get or create value · `map.getOrPut(key) { default }` · returns `V` · example `scores.getOrPut("Lin") { 0 }`
- **java:** Insert only if absent · `map.putIfAbsent(key, value)` · returns `V (previous value)` · example `scores.putIfAbsent("Lin", 0);`

### 61. Java · Maps and HashMaps: Read and update values

- **ID:** `syntax:collections:map-operations:java:03`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** Yes

**Question:** Java: read "Lin" from scores and use 0 when the key is absent.

**Options:**
- **a · correct answer** `scores.getOrDefault("Lin", 0)` — role: `correct`; valid in: java. getOrDefault returns 0 when the key is missing.
- **b** `scores["Lin"] ?: 0` — role: `otherLanguageTwin`; valid in: kotlin. Kotlin uses indexed lookup with Elvis for a fallback.
- **c** `scores.get("Lin")` — role: `semanticTrap`; valid in: none. get can return null; it does not supply the required 0.
- **d** `scores.getOrCreate("Lin", 0)` — role: `nearMiss`; valid in: none. Java Map has no getOrCreate method.

**Remember:** getOrDefault reads with a fallback; putIfAbsent writes only when missing.

**Answer-card reference rows:**
- **kotlin:** Read with a default · `map.getOrDefault(key, default)` · returns `V` · example `scores.getOrDefault("Lin", 0)`
- **java:** Read with a default · `map.getOrDefault(key, default)` · returns `V` · example `scores.getOrDefault("Lin", 0)`

### 62. Kotlin · Maps and HashMaps: Read and update values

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
- **a · correct answer** `scores.getOrPut("Lin") { 0 }` — role: `correct`; valid in: kotlin. Kotlin getOrPut returns the existing value or stores the default.
- **b** `scores.putIfAbsent("Lin", 0)` — role: `otherLanguageTwin`; valid in: java, kotlin. This Java-style method works through Kotlin interop; getOrPut is idiomatic.
- **c** `scores["Lin"] = 0` — role: `semanticTrap`; valid in: none. Assignment replaces an existing score instead of preserving it.
- **d** `scores.getOrCreate("Lin", 0)` — role: `nearMiss`; valid in: none. There is no getOrCreate operation in the reference.

**Remember:** Kotlin getOrPut is a get plus conditional insertion, not unconditional assignment.

**Answer-card reference rows:**
- **kotlin:** Get or create value · `map.getOrPut(key) { default }` · returns `V` · example `scores.getOrPut("Lin") { 0 }`
- **java:** Insert only if absent · `map.putIfAbsent(key, value)` · returns `V (previous value)` · example `scores.putIfAbsent("Lin", 0);`

### 63. Kotlin · Maps and HashMaps: Check keys and values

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
- **a · correct answer** true — role: `correct`; valid in: not applicable. scores.values contains the mapped value 95.
- **b** false — role: `semanticTrap`; valid in: not applicable. This would be false if checking the map keys instead.
- **c** Compile error: in checks map keys only — role: `otherLanguageTwin`; valid in: not applicable. in on a Map checks keys; scores.values is a value collection.
- **d** Runtime error: NoSuchElementException — role: `nearMiss`; valid in: not applicable. Collection membership returns a Boolean and does not throw here.

**Remember:** For a Kotlin Map, `in map` checks keys; `in map.values` checks values.

**Answer-card reference rows:**
- **kotlin:** Check for a value · `value in map.values` · returns `Boolean` · example `95 in scores.values`
- **java:** Check for a value · `map.containsValue(value)` · returns `boolean` · example `scores.containsValue(95)`

### 64. Java · Maps and HashMaps: Check keys and values

- **ID:** `syntax:collections:map-membership:java:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Java: check whether any value in scores equals 95.

**Options:**
- **a · correct answer** `scores.containsValue(95)` — role: `correct`; valid in: java. Java Map uses containsValue to search mapped values.
- **b** `95 in scores.values` — role: `otherLanguageTwin`; valid in: kotlin. This is Kotlin membership syntax.
- **c** `scores.containsKey(95)` — role: `wrongReceiver`; valid in: none. containsKey searches the key set, not the values.
- **d** `scores.hasValue(95)` — role: `nearMiss`; valid in: none. Map has containsValue, not hasValue.

**Remember:** Java Map separates containsKey(key) from containsValue(value).

**Answer-card reference rows:**
- **kotlin:** Check for a value · `value in map.values` · returns `Boolean` · example `95 in scores.values`
- **java:** Check for a value · `map.containsValue(value)` · returns `boolean` · example `scores.containsValue(95)`

### 65. Kotlin · Maps and HashMaps: Check keys and values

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
- **a** `"Ada" in scores` — role: `wrongReceiver`; valid in: kotlin. This checks a String key.
- **b** `95 in scores.values` — role: `wrongReceiver`; valid in: kotlin. This checks an Int mapped value.
- **c · correct answer** `"Ada" in scores.values` — role: `correct`; valid in: none. values is a Collection<Int>, not a Collection<String>.
- **d** `scores.containsKey("Ada")` — role: `otherLanguageTwin`; valid in: kotlin. Kotlin Map provides containsKey for a key lookup.

**Remember:** Read the map’s generic types before checking keys or values.

**Answer-card reference rows:**
- **kotlin:** Check for a key · `key in map` · returns `Boolean` · example `"Ada" in scores`
- **java:** Check for a key · `map.containsKey(key)` · returns `boolean` · example `scores.containsKey("Ada")`
- **kotlin:** Check for a value · `value in map.values` · returns `Boolean` · example `95 in scores.values`
- **java:** Check for a value · `map.containsValue(value)` · returns `boolean` · example `scores.containsValue(95)`

### 66. Java · Maps and HashMaps: Check keys and values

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
- **a · correct answer** `scores.containsValue(95)` — role: `correct`; valid in: java, kotlin. Java Map checks mapped values with containsValue.
- **b** `95 in scores.values` — role: `otherLanguageTwin`; valid in: kotlin. The in operator is Kotlin syntax.
- **c** `scores.containsKey(95)` — role: `wrongReceiver`; valid in: none. This checks keys, which are String in this map.
- **d** `scores.hasValue(95)` — role: `nearMiss`; valid in: none. Java Map has no hasValue method.

**Remember:** Translate Kotlin `value in map.values` to Java `map.containsValue(value)`.

**Answer-card reference rows:**
- **kotlin:** Check for a value · `value in map.values` · returns `Boolean` · example `95 in scores.values`
- **java:** Check for a value · `map.containsValue(value)` · returns `boolean` · example `scores.containsValue(95)`

### 67. Java · Maps and HashMaps: Remove entries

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
- **a · correct answer** No; remove returns false and keeps Ada -> 95 — role: `correct`; valid in: not applicable. The key exists, but its current value does not equal 90.
- **b** Yes; remove returns true and deletes Ada — role: `semanticTrap`; valid in: not applicable. The two-argument overload removes only when both key and value match.
- **c** Compile error: remove accepts one argument — role: `semanticTrap`; valid in: not applicable. Java Map also supports conditional remove(key, value).
- **d** No; remove returns true and keeps the entry — role: `nearMiss`; valid in: not applicable. A failed conditional removal returns false.

**Remember:** Map.remove(key, value) is conditional; a mismatched value leaves the entry.

**Answer-card reference rows:**
- **kotlin:** Remove matching key and value · `map.remove(key, value)` · returns `Boolean` · example `scores.remove("Ada", 95)`
- **java:** Remove matching key and value · `map.remove(key, value)` · returns `boolean` · example `scores.remove("Ada", 95);`

### 68. Kotlin · Maps and HashMaps: Remove entries

- **ID:** `syntax:collections:map-removal:kotlin:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Kotlin: remove "Ada" only when its current value is 95.

**Options:**
- **a · correct answer** `scores.remove("Ada", 95)` — role: `correct`; valid in: kotlin, java. The two-argument form removes only a matching key-value pair.
- **b** `scores.remove("Ada")` — role: `semanticTrap`; valid in: none. This removes by key regardless of its current value.
- **c** `scores.removeValue("Ada", 95)` — role: `wrongReceiver`; valid in: none. Map has no removeValue operation.
- **d** `scores.delete("Ada", 95)` — role: `nearMiss`; valid in: none. Kotlin Map uses remove, not delete.

**Remember:** The two-argument remove is conditional; the one-argument form removes by key.

**Answer-card reference rows:**
- **kotlin:** Remove matching key and value · `map.remove(key, value)` · returns `Boolean` · example `scores.remove("Ada", 95)`
- **java:** Remove matching key and value · `map.remove(key, value)` · returns `boolean` · example `scores.remove("Ada", 95);`

### 69. Kotlin · Maps and HashMaps: Remove entries

- **ID:** `syntax:collections:map-removal:kotlin:03`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Kotlin: which call removes the entry for key "Ada" from mutable map scores?

**Options:**
- **a · correct answer** `scores.remove("Ada")` — role: `correct`; valid in: kotlin, java. One-argument remove deletes the entry for this key.
- **b** `scores.remove("Ada", 95)` — role: `semanticTrap`; valid in: none. This removes only when the mapped value is 95.
- **c** `scores.removeKey("Ada")` — role: `nearMiss`; valid in: none. Map has no removeKey method.
- **d** `scores.delete("Ada")` — role: `wrongReceiver`; valid in: none. Kotlin Map uses remove, not delete.

**Remember:** One-argument Map.remove deletes the entry for that key.

**Answer-card reference rows:**
- **kotlin:** Remove by key · `map.remove(key)` · returns `V?` · example `scores.remove("Ada")`
- **java:** Remove by key · `map.remove(key)` · returns `V` · example `scores.remove("Ada");`

### 70. Java · Maps and HashMaps: Remove entries

- **ID:** `syntax:collections:map-removal:java:04`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Java: remove "Ada" only if its current mapped value is 95.

**Options:**
- **a · correct answer** `scores.remove("Ada", 95)` — role: `correct`; valid in: java, kotlin. Map.remove(key, value) removes only an exact key-value match.
- **b** `scores.remove("Ada")` — role: `semanticTrap`; valid in: none. This removes by key even if its mapped value is not 95.
- **c** `scores.removeValue("Ada", 95)` — role: `wrongReceiver`; valid in: none. Map has no removeValue method.
- **d** `scores.delete("Ada", 95)` — role: `nearMiss`; valid in: none. Java Map uses remove, not delete.

**Remember:** Conditional remove protects an entry if its value has changed.

**Answer-card reference rows:**
- **kotlin:** Remove matching key and value · `map.remove(key, value)` · returns `Boolean` · example `scores.remove("Ada", 95)`
- **java:** Remove matching key and value · `map.remove(key, value)` · returns `boolean` · example `scores.remove("Ada", 95);`

### 71. Kotlin · Maps and HashMaps: Get keys, values, and entries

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
- **a · correct answer** true — role: `correct`; valid in: not applicable. scores.keys contains the key "Ada".
- **b** false — role: `semanticTrap`; valid in: not applicable. The key view includes every key in the map.
- **c** false: Java uses keySet() — role: `otherLanguageTwin`; valid in: not applicable. Java Map names this view keySet(); Kotlin keys is a property.
- **d** Runtime error: UnsupportedOperationException — role: `nearMiss`; valid in: not applicable. Reading a Map view is allowed even for a read-only Map.

**Remember:** Kotlin Map exposes keys, values, and entries as properties.

**Answer-card reference rows:**
- **kotlin:** Keys · `map.keys` · returns `Set<K>` · example `scores.keys`
- **java:** Keys · `map.keySet()` · returns `Set<K>` · example `scores.keySet()`
- **kotlin:** Values · `map.values` · returns `Collection<V>` · example `scores.values`
- **java:** Values · `map.values()` · returns `Collection<V>` · example `scores.values()`
- **kotlin:** Key-value entries · `map.entries` · returns `Set<Map.Entry<K, V>>` · example `scores.entries`
- **java:** Key-value entries · `map.entrySet()` · returns `Set<Map.Entry<K, V>>` · example `scores.entrySet()`

### 72. Java · Maps and HashMaps: Get keys, values, and entries

- **ID:** `syntax:collections:map-views:java:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Java: get a view of key-value entries from Map<String, Integer> scores.

**Options:**
- **a · correct answer** `scores.entrySet()` — role: `correct`; valid in: java. Java Map entrySet returns the key-value entry view.
- **b** `scores.entries` — role: `otherLanguageTwin`; valid in: kotlin. Kotlin exposes this view as the entries property.
- **c** `scores.getEntries()` — role: `wrongReceiver`; valid in: none. Java Map does not define getEntries.
- **d** `scores.entryList()` — role: `nearMiss`; valid in: none. Map has no entryList method.

**Remember:** Java Map uses entrySet(); Kotlin reads map.entries.

**Answer-card reference rows:**
- **kotlin:** Key-value entries · `map.entries` · returns `Set<Map.Entry<K, V>>` · example `scores.entries`
- **java:** Key-value entries · `map.entrySet()` · returns `Set<Map.Entry<K, V>>` · example `scores.entrySet()`

### 73. Kotlin · Maps and HashMaps: Get keys, values, and entries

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
- **a · correct answer** `scores.entries` — role: `correct`; valid in: kotlin. Kotlin exposes the entry view as a property.
- **b** `scores.entrySet()` — role: `otherLanguageTwin`; valid in: java. This is the Java method form.
- **c** `scores.values` — role: `wrongReceiver`; valid in: none. This drops the keys and returns only mapped values.
- **d** `scores.entryList` — role: `nearMiss`; valid in: none. Kotlin Map has entries, not entryList.

**Remember:** Java entrySet() and Kotlin entries expose key-value pairs.

**Answer-card reference rows:**
- **kotlin:** Key-value entries · `map.entries` · returns `Set<Map.Entry<K, V>>` · example `scores.entries`
- **java:** Key-value entries · `map.entrySet()` · returns `Set<Map.Entry<K, V>>` · example `scores.entrySet()`

### 74. Java · Maps and HashMaps: Get keys, values, and entries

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
- **a · correct answer** `scores.values()` — role: `correct`; valid in: java. Java Map exposes its values view through values().
- **b** `scores.values` — role: `otherLanguageTwin`; valid in: kotlin. This property access is Kotlin syntax.
- **c** `scores.valueSet()` — role: `wrongReceiver`; valid in: none. Map has no valueSet method.
- **d** `scores.getValues()` — role: `nearMiss`; valid in: none. Java Map defines values(), not getValues().

**Remember:** Kotlin uses the values property; Java calls values().

**Answer-card reference rows:**
- **kotlin:** Values · `map.values` · returns `Collection<V>` · example `scores.values`
- **java:** Values · `map.values()` · returns `Collection<V>` · example `scores.values()`

### 75. Java · Collections: Check empty state and clear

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
- **a · correct answer** true — role: `correct`; valid in: not applicable. An empty list has no elements.
- **b** false — role: `semanticTrap`; valid in: not applicable. false would mean at least one element is present.
- **c** Compile error: use size() == 0 — role: `otherLanguageTwin`; valid in: not applicable. Java List has an isEmpty method.
- **d** null — role: `nearMiss`; valid in: not applicable. isEmpty returns a Boolean, not null.

**Remember:** isEmpty checks the collection state without needing a size comparison.

**Answer-card reference rows:**
- **kotlin:** Check empty · `items.isEmpty()` · returns `Boolean` · example `names.isEmpty()`
- **java:** Check empty · `items.isEmpty()` · returns `boolean` · example `names.isEmpty()`

### 76. Kotlin · Collections: Check empty state and clear

- **ID:** `syntax:collections:collection-status:kotlin:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Kotlin: choose the most idiomatic check that names is not empty.

**Options:**
- **a · correct answer** `names.isNotEmpty()` — role: `correct`; valid in: kotlin. Kotlin provides isNotEmpty as a direct positive check.
- **b** `!names.isEmpty()` — role: `otherLanguageTwin`; valid in: java, kotlin. Java commonly expresses not-empty by negating isEmpty.
- **c** `names.notEmpty()` — role: `wrongReceiver`; valid in: none. There is no notEmpty method.
- **d** `names.size() > 0` — role: `nearMiss`; valid in: none. Kotlin collection size is a property, not a method.

**Remember:** Kotlin isNotEmpty reads directly; Java commonly negates isEmpty().

**Answer-card reference rows:**
- **kotlin:** Check not empty · `items.isNotEmpty()` · returns `Boolean` · example `names.isNotEmpty()`
- **java:** Check not empty · `!items.isEmpty()` · returns `boolean` · example `!names.isEmpty()`

### 77. Java · Collections: Check empty state and clear

- **ID:** `syntax:collections:collection-status:java:03`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Java: choose the most idiomatic expression that checks whether names is not empty.

**Options:**
- **a · correct answer** `!names.isEmpty()` — role: `correct`; valid in: java. Negating isEmpty directly expresses the positive condition.
- **b** `names.isNotEmpty()` — role: `otherLanguageTwin`; valid in: kotlin. Kotlin provides isNotEmpty as a direct positive check.
- **c** `names.size() > 0` — role: `nearMiss`; valid in: java. This works in Java but is less idiomatic than negating isEmpty.
- **d** `names.notEmpty()` — role: `wrongReceiver`; valid in: none. Java Collection has no notEmpty method.

**Remember:** Negate isEmpty() in Java to test whether a collection has elements.

**Answer-card reference rows:**
- **kotlin:** Check not empty · `items.isNotEmpty()` · returns `Boolean` · example `names.isNotEmpty()`
- **java:** Check not empty · `!items.isEmpty()` · returns `boolean` · example `!names.isEmpty()`

### 78. Kotlin · Collections: Check empty state and clear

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
- **a · correct answer** `names.isNotEmpty()` — role: `correct`; valid in: kotlin. Kotlin provides a direct positive collection check.
- **b** `!names.isEmpty()` — role: `otherLanguageTwin`; valid in: java, kotlin. This is the Java-style expression and also compiles in Kotlin.
- **c** `names.notEmpty()` — role: `wrongReceiver`; valid in: none. There is no notEmpty method.
- **d** `names.size() > 0` — role: `nearMiss`; valid in: none. Kotlin collection size is a property.

**Remember:** Use Kotlin isNotEmpty() for the positive form of a collection check.

**Answer-card reference rows:**
- **kotlin:** Check not empty · `items.isNotEmpty()` · returns `Boolean` · example `names.isNotEmpty()`
- **java:** Check not empty · `!items.isEmpty()` · returns `boolean` · example `!names.isEmpty()`
- **kotlin:** Clear mutable collection · `items.clear()` · returns `Unit` · example `names.clear()`
- **java:** Clear mutable collection · `items.clear()` · returns `void` · example `names.clear();`


## Everyday syntax

### 1. Kotlin · Declare a variable

- **ID:** `syntax:everyday-syntax:variables:kotlin:01`
- **Type:** predict
- **Difficulty:** easy
- **Trap round:** No

**Question:** Does this Kotlin program compile?

**kotlin snippet:**

```kotlin
val name = "Ada"
name = "Lin"
```

**Options:**
- **a · correct answer** No: val cannot be reassigned — role: `correct`; valid in: not applicable. val makes the reference read-only after initialization.
- **b** Yes: name changes to Lin — role: `semanticTrap`; valid in: not applicable. Reassignment requires var rather than val.
- **c** No: String values cannot be assigned — role: `nearMiss`; valid in: not applicable. String assignment is valid; the val binding is the issue.
- **d** Yes, but name remains Ada — role: `otherLanguageTwin`; valid in: not applicable. Kotlin reports a compile error for reassignment to val.

**Remember:** Kotlin val cannot be reassigned; choose var when the reference changes.

**Answer-card reference rows:**
- **kotlin:** Read-only reference · `val name = value` · returns `String` · example `val name = "Ada"`
- **java:** Read-only reference · `final Type name = value` · returns `String` · example `final String name = "Ada";`
- **kotlin:** Reassignable reference · `var count = value` · returns `Int` · example `var count = 0`
- **java:** Reassignable variable · `Type name = value` · returns `int` · example `int count = 0;`

### 2. Java · Declare a variable

- **ID:** `syntax:everyday-syntax:variables:java:02`
- **Type:** chooseTool
- **Difficulty:** easy
- **Trap round:** No

**Question:** Java: declare a String name that cannot be reassigned.

**Options:**
- **a · correct answer** `final String name = "Ada";` — role: `correct`; valid in: java. final prevents reassignment of this local variable.
- **b** `val name = "Ada"` — role: `otherLanguageTwin`; valid in: kotlin. Kotlin uses val for a read-only reference.
- **c** `String name = "Ada"; name = "Lin";` — role: `semanticTrap`; valid in: none. This declares a reassignable Java variable.
- **d** `readonly String name = "Ada";` — role: `nearMiss`; valid in: none. Java uses final, not readonly.

**Remember:** Java final and Kotlin val both prevent reassignment of the variable.

**Answer-card reference rows:**
- **kotlin:** Read-only reference · `val name = value` · returns `String` · example `val name = "Ada"`
- **java:** Read-only reference · `final Type name = value` · returns `String` · example `final String name = "Ada";`
- **kotlin:** Reassignable reference · `var count = value` · returns `Int` · example `var count = 0`
- **java:** Reassignable variable · `Type name = value` · returns `int` · example `int count = 0;`

### 3. Kotlin · Declare a variable

- **ID:** `syntax:everyday-syntax:variables:kotlin:03`
- **Type:** translate
- **Difficulty:** medium
- **Trap round:** No

**Question:** Translate a reassignable Java int count into Kotlin.

**java snippet:**

```java
int count = 0;
count = 1;
```

**Options:**
- **a · correct answer** `var count = 0` — role: `correct`; valid in: kotlin. Kotlin var permits reassignment.
- **b** `val count = 0` — role: `semanticTrap`; valid in: none. val cannot be reassigned after initialization.
- **c** `int count = 0;` — role: `otherLanguageTwin`; valid in: java. This is Java typed-variable syntax.
- **d** `var count = 0L` — role: `nearMiss`; valid in: none. This declares a Long rather than the requested Int.

**Remember:** A Java variable reassigned later maps to Kotlin var, not val.

**Answer-card reference rows:**
- **kotlin:** Read-only reference · `val name = value` · returns `String` · example `val name = "Ada"`
- **java:** Read-only reference · `final Type name = value` · returns `String` · example `final String name = "Ada";`
- **kotlin:** Reassignable reference · `var count = value` · returns `Int` · example `var count = 0`
- **java:** Reassignable variable · `Type name = value` · returns `int` · example `int count = 0;`

### 4. Java · Declare a variable

- **ID:** `syntax:everyday-syntax:variables:java:04`
- **Type:** translate
- **Difficulty:** medium
- **Trap round:** No

**Question:** Translate Kotlin `val name = "Ada"` to a read-only Java reference.

**kotlin snippet:**

```kotlin
val name = "Ada"
```

**Options:**
- **a · correct answer** `final String name = "Ada";` — role: `correct`; valid in: java. Java final prevents reassigning the reference.
- **b** `String name = "Ada"; name = "Lin";` — role: `semanticTrap`; valid in: none. This Java local variable remains reassignable.
- **c** `val name = "Ada"` — role: `otherLanguageTwin`; valid in: kotlin. Kotlin uses val for a read-only reference.
- **d** `readonly String name = "Ada";` — role: `nearMiss`; valid in: none. Java has no readonly variable modifier.

**Remember:** Translate Kotlin val to Java final plus an explicit type.

**Answer-card reference rows:**
- **kotlin:** Read-only reference · `val name = value` · returns `String` · example `val name = "Ada"`
- **java:** Read-only reference · `final Type name = value` · returns `String` · example `final String name = "Ada";`
- **kotlin:** Reassignable reference · `var count = value` · returns `Int` · example `var count = 0`
- **java:** Reassignable variable · `Type name = value` · returns `int` · example `int count = 0;`

### 5. Kotlin · Choose with a condition

- **ID:** `syntax:everyday-syntax:conditions:kotlin:01`
- **Type:** predict
- **Difficulty:** easy
- **Trap round:** No

**Question:** What value is assigned to result when score is 72?

**kotlin snippet:**

```kotlin
val score = 72
val result = if (score >= 60) "Pass" else "Retry"
```

**Options:**
- **a · correct answer** Pass — role: `correct`; valid in: not applicable. 72 meets the >= 60 condition, so the first branch is selected.
- **b** Retry — role: `semanticTrap`; valid in: not applicable. The else branch runs only when score is below 60.
- **c** Compile error: if is not an expression — role: `otherLanguageTwin`; valid in: not applicable. Kotlin allows if/else to produce a value.
- **d** null — role: `nearMiss`; valid in: not applicable. Both branches provide a String result.

**Remember:** Kotlin if/else can return the selected branch as a value.

**Answer-card reference rows:**
- **kotlin:** If / else · `if (condition) { ... } else { ... }` · returns `No value (statement)` · example `if (score >= 60) { result = "Pass" } else { result = "Retry" }`
- **java:** If / else · `if (condition) { ... } else { ... }` · returns `No value (statement)` · example `if (score >= 60) { result = "Pass"; } else { result = "Retry"; }`

### 6. Java · Choose with a condition

- **ID:** `syntax:everyday-syntax:conditions:java:02`
- **Type:** chooseTool
- **Difficulty:** easy
- **Trap round:** No

**Question:** Java: assign Pass when score >= 60; otherwise assign Retry.

**Options:**
- **a · correct answer** `if(score>=60) result="Pass"; else result="Retry";` — role: `correct`; valid in: java. Java uses if/else statements with terminated assignments.
- **b** `if(score>=60) result="Pass" else result="Retry"` — role: `otherLanguageTwin`; valid in: none. This omits Java statement punctuation between branches.
- **c** `if(score>=60) result="Retry"; else result="Pass";` — role: `semanticTrap`; valid in: none. The branches assign the opposite values.
- **d** `when (score >= 60) result = "Pass"` — role: `nearMiss`; valid in: none. when is Kotlin syntax, not Java if/else syntax.

**Remember:** Java conditions use if/else statements and terminate assignments with semicolons.

**Answer-card reference rows:**
- **kotlin:** If / else · `if (condition) { ... } else { ... }` · returns `No value (statement)` · example `if (score >= 60) { result = "Pass" } else { result = "Retry" }`
- **java:** If / else · `if (condition) { ... } else { ... }` · returns `No value (statement)` · example `if (score >= 60) { result = "Pass"; } else { result = "Retry"; }`

### 7. Kotlin · Choose with a condition

- **ID:** `syntax:everyday-syntax:conditions:kotlin:03`
- **Type:** translate
- **Difficulty:** medium
- **Trap round:** No

**Question:** Translate Java’s pass-or-retry if/else assignment into Kotlin.

**java snippet:**

```java
if (score >= 60) result = "Pass"; else result = "Retry";
```

**Options:**
- **a · correct answer** `if(score>=60){result="Pass"}else{result="Retry"}` — role: `correct`; valid in: kotlin. Kotlin uses the same if/else branch structure.
- **b** `if(score>=60){result="Retry"}else{result="Pass"}` — role: `semanticTrap`; valid in: none. The branch values are reversed.
- **c** `if(score>=60){result="Pass";}else{result="Retry";}` — role: `otherLanguageTwin`; valid in: java. This Java-style semicolon form is not the Kotlin reference form.
- **d** `if score >= 60 then "Pass" else "Retry"` — role: `nearMiss`; valid in: none. Kotlin requires parentheses around the condition.

**Remember:** The condition and branch order stay the same when translating if/else.

**Answer-card reference rows:**
- **kotlin:** If / else · `if (condition) { ... } else { ... }` · returns `No value (statement)` · example `if (score >= 60) { result = "Pass" } else { result = "Retry" }`
- **java:** If / else · `if (condition) { ... } else { ... }` · returns `No value (statement)` · example `if (score >= 60) { result = "Pass"; } else { result = "Retry"; }`

### 8. Java · Choose with a condition

- **ID:** `syntax:everyday-syntax:conditions:java:04`
- **Type:** translate
- **Difficulty:** medium
- **Trap round:** No

**Question:** Translate Kotlin if/else assignment syntax into Java.

**kotlin snippet:**

```kotlin
if (score >= 60) { result = "Pass" } else { result = "Retry" }
```

**Options:**
- **a · correct answer** `if(score>=60) result="Pass"; else result="Retry";` — role: `correct`; valid in: java. Java statement assignments end in semicolons.
- **b** `if(score>=60) result="Retry"; else result="Pass";` — role: `semanticTrap`; valid in: none. The pass/retry outcomes are reversed.
- **c** `if(score>=60){result="Pass"}else{result="Retry"}` — role: `otherLanguageTwin`; valid in: kotlin. This is the Kotlin-style branch spelling.
- **d** `if score >= 60 then result = "Pass"` — role: `nearMiss`; valid in: none. Java requires parentheses around the condition.

**Remember:** When converting Kotlin branches to Java statements, include semicolons.

**Answer-card reference rows:**
- **kotlin:** If / else · `if (condition) { ... } else { ... }` · returns `No value (statement)` · example `if (score >= 60) { result = "Pass" } else { result = "Retry" }`
- **java:** If / else · `if (condition) { ... } else { ... }` · returns `No value (statement)` · example `if (score >= 60) { result = "Pass"; } else { result = "Retry"; }`

### 9. Kotlin · Declare a function or method

- **ID:** `syntax:everyday-syntax:functions:kotlin:01`
- **Type:** predict
- **Difficulty:** easy
- **Trap round:** No

**Question:** What does add(4, 2) return?

**kotlin snippet:**

```kotlin
fun add(a: Int, b: Int): Int = a + b
println(add(4, 2))
```

**Options:**
- **a · correct answer** 6 — role: `correct`; valid in: not applicable. The expression body returns the sum of its two arguments.
- **b** 42 — role: `semanticTrap`; valid in: not applicable. The arguments are added numerically, not concatenated.
- **c** Unit — role: `otherLanguageTwin`; valid in: not applicable. This function declares Int and returns a + b.
- **d** Compile error: expression body needs return — role: `nearMiss`; valid in: not applicable. Kotlin expression-bodied functions return the expression implicitly.

**Remember:** A Kotlin expression body returns its expression; the declared return type is Int.

**Answer-card reference rows:**
- **kotlin:** Return a value · `fun name(arg: Type): Type` · returns `Int` · example `fun add(a: Int, b: Int): Int = a + b`
- **java:** Return a value · `static Type name(Type arg)` · returns `int` · example `static int add(int a, int b) { return a + b; }`

### 10. Java · Declare a function or method

- **ID:** `syntax:everyday-syntax:functions:java:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Java: choose a static int method that returns a + b.

**Options:**
- **a · correct answer** `static int add(int a, int b)` — role: `correct`; valid in: java. Java declares return type before method name and typed parameters.
- **b** `fun add(a: Int, b: Int): Int` — role: `otherLanguageTwin`; valid in: kotlin. This is Kotlin function declaration syntax.
- **c** `static void add(int a, int b)` — role: `semanticTrap`; valid in: none. void cannot return the required integer sum.
- **d** `int static add(a, b)` — role: `nearMiss`; valid in: none. Java places static before the return type and types parameters.

**Remember:** Java method order: modifiers, return type, name, typed parameters.

**Answer-card reference rows:**
- **kotlin:** Return a value · `fun name(arg: Type): Type` · returns `Int` · example `fun add(a: Int, b: Int): Int = a + b`
- **java:** Return a value · `static Type name(Type arg)` · returns `int` · example `static int add(int a, int b) { return a + b; }`

### 11. Kotlin · Declare a function or method

- **ID:** `syntax:everyday-syntax:functions:kotlin:03`
- **Type:** translate
- **Difficulty:** medium
- **Trap round:** No

**Question:** Translate Java’s static add(int, int) method into Kotlin.

**java snippet:**

```java
static int add(int a, int b) { return a + b; }
```

**Options:**
- **a · correct answer** `fun add(a: Int, b: Int): Int = a + b` — role: `correct`; valid in: kotlin. Kotlin places parameter types after names and can use an expression body.
- **b** `fun add(a, b): Int = a + b` — role: `nearMiss`; valid in: none. Kotlin parameters require explicit types.
- **c** `static int add(int a, int b)` — role: `otherLanguageTwin`; valid in: java. This is the Java method declaration form.
- **d** `fun add(a: Int, b: Int): Unit = a + b` — role: `semanticTrap`; valid in: none. The expression returns Int, not Unit.

**Remember:** Kotlin parameters use `name: Type`; the return type follows the parentheses.

**Answer-card reference rows:**
- **kotlin:** Return a value · `fun name(arg: Type): Type` · returns `Int` · example `fun add(a: Int, b: Int): Int = a + b`
- **java:** Return a value · `static Type name(Type arg)` · returns `int` · example `static int add(int a, int b) { return a + b; }`

### 12. Java · Declare a function or method

- **ID:** `syntax:everyday-syntax:functions:java:04`
- **Type:** translate
- **Difficulty:** medium
- **Trap round:** No

**Question:** Translate Kotlin add(a: Int, b: Int): Int to a Java method header.

**kotlin snippet:**

```kotlin
fun add(a: Int, b: Int): Int = a + b
```

**Options:**
- **a · correct answer** `static int add(int a, int b)` — role: `correct`; valid in: java. Java puts int before the method name and each parameter.
- **b** `static void add(int a, int b)` — role: `semanticTrap`; valid in: none. void cannot represent the returned sum.
- **c** `fun add(a: Int, b: Int): Int` — role: `otherLanguageTwin`; valid in: kotlin. This is Kotlin function syntax.
- **d** `int add(a, b)` — role: `nearMiss`; valid in: none. Java method parameters need explicit types.

**Remember:** Move Kotlin’s return type before the Java method name.

**Answer-card reference rows:**
- **kotlin:** Return a value · `fun name(arg: Type): Type` · returns `Int` · example `fun add(a: Int, b: Int): Int = a + b`
- **java:** Return a value · `static Type name(Type arg)` · returns `int` · example `static int add(int a, int b) { return a + b; }`

### 13. Kotlin · Accept and pass a function

- **ID:** `syntax:everyday-syntax:higher-order-functions:kotlin:01`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Kotlin: type a parameter that accepts an Int-to-Int operation.

**Options:**
- **a · correct answer** `operation: (Int) -> Int` — role: `correct`; valid in: kotlin. Kotlin function types put input types before -> and the result after.
- **b** `IntUnaryOperator operation` — role: `otherLanguageTwin`; valid in: java. Java can represent this with a functional interface.
- **c** `operation: Int -> Int` — role: `nearMiss`; valid in: none. Kotlin function types require parentheses around parameter types.
- **d** `operation: (Int) -> Unit` — role: `semanticTrap`; valid in: none. Unit means the function returns no value, unlike Int.

**Remember:** Kotlin function type: `(Input) -> Output`.

**Answer-card reference rows:**
- **kotlin:** Accept a function parameter · `operation: (Int, Int) -> Int` · returns `Int` · example `fun calculate(a: Int, b: Int, operation: (Int, Int) -> Int) = operation(a, b)`
- **java:** Accept a function parameter · `IntBinaryOperator operation` · returns `int` · example `static int calculate(int a, int b, IntBinaryOperator operation) { return operation.applyAsInt(a, b); }`
- **kotlin:** Pass a lambda argument · `calculate(4, 2) { a, b -> a + b }` · returns `Int` · example `val sum = calculate(4, 2) { a, b -> a + b }`
- **java:** Pass a lambda argument · `calculate(4, 2, (a, b) -> a + b)` · returns `int` · example `int sum = calculate(4, 2, (a, b) -> a + b);`

### 14. Java · Accept and pass a function

- **ID:** `syntax:everyday-syntax:higher-order-functions:java:02`
- **Type:** chooseTool
- **Difficulty:** tricky
- **Trap round:** No

**Question:** Java: pass an operation that accepts two ints and returns an int.

**Options:**
- **a · correct answer** `IntBinaryOperator operation` — role: `correct`; valid in: java. IntBinaryOperator models an int-to-int binary function.
- **b** `operation: (Int, Int) -> Int` — role: `otherLanguageTwin`; valid in: kotlin. This is Kotlin function-type syntax.
- **c** `BiConsumer<Integer, Integer> operation` — role: `semanticTrap`; valid in: none. BiConsumer returns no value, so it cannot produce the sum.
- **d** `Function<int, int> operation` — role: `nearMiss`; valid in: none. Java generics cannot use primitive int type arguments.

**Remember:** Java higher-order parameters use a matching functional interface.

**Answer-card reference rows:**
- **kotlin:** Accept a function parameter · `operation: (Int, Int) -> Int` · returns `Int` · example `fun calculate(a: Int, b: Int, operation: (Int, Int) -> Int) = operation(a, b)`
- **java:** Accept a function parameter · `IntBinaryOperator operation` · returns `int` · example `static int calculate(int a, int b, IntBinaryOperator operation) { return operation.applyAsInt(a, b); }`
- **kotlin:** Pass a lambda argument · `calculate(4, 2) { a, b -> a + b }` · returns `Int` · example `val sum = calculate(4, 2) { a, b -> a + b }`
- **java:** Pass a lambda argument · `calculate(4, 2, (a, b) -> a + b)` · returns `int` · example `int sum = calculate(4, 2, (a, b) -> a + b);`

### 15. Kotlin · Accept and pass a function

- **ID:** `syntax:everyday-syntax:higher-order-functions:kotlin:03`
- **Type:** translate
- **Difficulty:** tricky
- **Trap round:** No

**Question:** Translate Java IntBinaryOperator to Kotlin’s two-int function type.

**java snippet:**

```java
static int calculate(int a, int b, IntBinaryOperator operation)
```

**Options:**
- **a · correct answer** `operation: (Int, Int) -> Int` — role: `correct`; valid in: kotlin. Two Int inputs and an Int result form this Kotlin function type.
- **b** `operation: (Int, Int) -> Unit` — role: `semanticTrap`; valid in: none. Unit loses the required returned Int.
- **c** `IntBinaryOperator operation` — role: `otherLanguageTwin`; valid in: java. This is Java functional-interface syntax.
- **d** `operation: Int, Int -> Int` — role: `nearMiss`; valid in: none. Kotlin wraps function input types in parentheses.

**Remember:** IntBinaryOperator maps to `(Int, Int) -> Int` in Kotlin.

**Answer-card reference rows:**
- **kotlin:** Accept a function parameter · `operation: (Int, Int) -> Int` · returns `Int` · example `fun calculate(a: Int, b: Int, operation: (Int, Int) -> Int) = operation(a, b)`
- **java:** Accept a function parameter · `IntBinaryOperator operation` · returns `int` · example `static int calculate(int a, int b, IntBinaryOperator operation) { return operation.applyAsInt(a, b); }`
- **kotlin:** Pass a lambda argument · `calculate(4, 2) { a, b -> a + b }` · returns `Int` · example `val sum = calculate(4, 2) { a, b -> a + b }`
- **java:** Pass a lambda argument · `calculate(4, 2, (a, b) -> a + b)` · returns `int` · example `int sum = calculate(4, 2, (a, b) -> a + b);`

### 16. Java · Accept and pass a function

- **ID:** `syntax:everyday-syntax:higher-order-functions:java:04`
- **Type:** translate
- **Difficulty:** tricky
- **Trap round:** No

**Question:** Translate Kotlin’s two-Int operation parameter into Java.

**kotlin snippet:**

```kotlin
operation: (Int, Int) -> Int
```

**Options:**
- **a · correct answer** `IntBinaryOperator operation` — role: `correct`; valid in: java. Java’s IntBinaryOperator accepts two ints and returns an int.
- **b** `BiConsumer<Integer, Integer> operation` — role: `semanticTrap`; valid in: none. BiConsumer does not return a result.
- **c** `operation: (Int, Int) -> Int` — role: `otherLanguageTwin`; valid in: kotlin. This is Kotlin function type syntax.
- **d** `Function<int, int> operation` — role: `nearMiss`; valid in: none. Function uses reference type arguments and accepts one input.

**Remember:** Use IntBinaryOperator for Java operations with two int inputs and an int result.

**Answer-card reference rows:**
- **kotlin:** Accept a function parameter · `operation: (Int, Int) -> Int` · returns `Int` · example `fun calculate(a: Int, b: Int, operation: (Int, Int) -> Int) = operation(a, b)`
- **java:** Accept a function parameter · `IntBinaryOperator operation` · returns `int` · example `static int calculate(int a, int b, IntBinaryOperator operation) { return operation.applyAsInt(a, b); }`
- **kotlin:** Pass a lambda argument · `calculate(4, 2) { a, b -> a + b }` · returns `Int` · example `val sum = calculate(4, 2) { a, b -> a + b }`
- **java:** Pass a lambda argument · `calculate(4, 2, (a, b) -> a + b)` · returns `int` · example `int sum = calculate(4, 2, (a, b) -> a + b);`

### 17. Kotlin · Handle a possibly missing value

- **ID:** `syntax:everyday-syntax:null-handling:kotlin:01`
- **Type:** predict
- **Difficulty:** medium
- **Trap round:** No

**Question:** What value is printed when name is null?

**kotlin snippet:**

```kotlin
val name: String? = null
println(name?.length)
```

**Options:**
- **a · correct answer** null — role: `correct`; valid in: not applicable. The safe call returns null instead of dereferencing a null receiver.
- **b** 0 — role: `semanticTrap`; valid in: not applicable. A safe call does not invent a numeric fallback.
- **c** NullPointerException — role: `otherLanguageTwin`; valid in: not applicable. The Kotlin ?. operator safely short-circuits this access.
- **d** Compile error: nullable values cannot use safe calls — role: `nearMiss`; valid in: not applicable. Safe calls are specifically supported for nullable receivers.

**Remember:** Kotlin `?.` skips property access when the receiver is null.

**Answer-card reference rows:**
- **kotlin:** Safe call · `value?.property` · returns `Int?` · example `name?.length`
- **java:** Null check · `value != null` · returns `No value (statement)` · example `if (name != null) { name.length(); }`
- **kotlin:** Fallback value · `value ?: fallback` · returns `String` · example `name ?: "Guest"`
- **java:** Fallback value · `value != null ? value : fallback` · returns `String` · example `name != null ? name : "Guest"`

### 18. Java · Handle a possibly missing value

- **ID:** `syntax:everyday-syntax:null-handling:java:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Java: guard name before calling length() to avoid a null dereference.

**Options:**
- **a · correct answer** `if (name != null) { name.length(); }` — role: `correct`; valid in: java. The explicit null check guards the dereference.
- **b** `name?.length` — role: `otherLanguageTwin`; valid in: kotlin. Kotlin uses a safe-call operator for nullable values.
- **c** `if (name == null) { name.length(); }` — role: `semanticTrap`; valid in: none. This dereferences name precisely when it is null.
- **d** `if (name !== null) { name.length(); }` — role: `nearMiss`; valid in: none. Java uses !=, not the Kotlin identity operator !==.

**Remember:** Java checks `value != null` before dereferencing it.

**Answer-card reference rows:**
- **kotlin:** Safe call · `value?.property` · returns `Int?` · example `name?.length`
- **java:** Null check · `value != null` · returns `No value (statement)` · example `if (name != null) { name.length(); }`
- **kotlin:** Fallback value · `value ?: fallback` · returns `String` · example `name ?: "Guest"`
- **java:** Fallback value · `value != null ? value : fallback` · returns `String` · example `name != null ? name : "Guest"`

### 19. Kotlin · Handle a possibly missing value

- **ID:** `syntax:everyday-syntax:null-handling:kotlin:03`
- **Type:** translate
- **Difficulty:** tricky
- **Trap round:** No

**Question:** Translate Java’s null check for name.length into Kotlin safe-call syntax.

**java snippet:**

```java
if (name != null) { count = name.length(); }
```

**Options:**
- **a · correct answer** `name?.length` — role: `correct`; valid in: kotlin. The safe call accesses length only when name is not null.
- **b** `name!!.length` — role: `semanticTrap`; valid in: none. !! throws if name is null instead of checking safely.
- **c** `if (name != null) { name.length(); }` — role: `otherLanguageTwin`; valid in: java. This is Java’s explicit null-check syntax.
- **d** `name.length?` — role: `nearMiss`; valid in: none. Kotlin places the safe-call operator on the receiver.

**Remember:** A Java null guard often becomes a Kotlin safe call.

**Answer-card reference rows:**
- **kotlin:** Safe call · `value?.property` · returns `Int?` · example `name?.length`
- **java:** Null check · `value != null` · returns `No value (statement)` · example `if (name != null) { name.length(); }`
- **kotlin:** Fallback value · `value ?: fallback` · returns `String` · example `name ?: "Guest"`
- **java:** Fallback value · `value != null ? value : fallback` · returns `String` · example `name != null ? name : "Guest"`

### 20. Java · Handle a possibly missing value

- **ID:** `syntax:everyday-syntax:null-handling:java:04`
- **Type:** translate
- **Difficulty:** tricky
- **Trap round:** No

**Question:** Translate Kotlin `name ?: "Guest"` into a Java fallback expression.

**kotlin snippet:**

```kotlin
val label = name ?: "Guest"
```

**Options:**
- **a · correct answer** `name != null ? name : "Guest"` — role: `correct`; valid in: java. The ternary chooses name or the fallback based on nullness.
- **b** `name == null ? name : "Guest"` — role: `semanticTrap`; valid in: none. This returns null in the case that should use Guest.
- **c** `name ?: "Guest"` — role: `otherLanguageTwin`; valid in: kotlin. Elvis operator syntax belongs to Kotlin.
- **d** `name ?? "Guest"` — role: `nearMiss`; valid in: none. Java uses a ternary here, not the ?? operator.

**Remember:** Kotlin Elvis `?:` maps to a Java null-check ternary.

**Answer-card reference rows:**
- **kotlin:** Fallback value · `value ?: fallback` · returns `String` · example `name ?: "Guest"`
- **java:** Fallback value · `value != null ? value : fallback` · returns `String` · example `name != null ? name : "Guest"`

### 21. Kotlin · Convert common types

- **ID:** `syntax:everyday-syntax:conversions:kotlin:01`
- **Type:** predict
- **Difficulty:** easy
- **Trap round:** No

**Question:** What Int does this Kotlin conversion produce?

**kotlin snippet:**

```kotlin
println("42".toInt())
```

**Options:**
- **a · correct answer** 42 — role: `correct`; valid in: not applicable. toInt parses the digits in the String as an Int.
- **b** The String "42" — role: `semanticTrap`; valid in: not applicable. The result is an Int, not the original String.
- **c** Compile error: use Integer.parseInt — role: `otherLanguageTwin`; valid in: not applicable. Integer.parseInt is Java syntax; Kotlin provides toInt().
- **d** 0 — role: `nearMiss`; valid in: not applicable. The String contains valid digits and parses to 42.

**Remember:** Kotlin String-to-Int conversion uses `toInt()`.

**Answer-card reference rows:**
- **kotlin:** String to Int · `value.toInt()` · returns `Int` · example `"42".toInt()`
- **java:** String to Int · `Integer.parseInt(value)` · returns `int` · example `Integer.parseInt("42")`
- **kotlin:** Number to String · `value.toString()` · returns `String` · example `42.toString()`
- **java:** Number to String · `String.valueOf(value)` · returns `String` · example `String.valueOf(42)`

### 22. Java · Convert common types

- **ID:** `syntax:everyday-syntax:conversions:java:02`
- **Type:** chooseTool
- **Difficulty:** easy
- **Trap round:** No

**Question:** Java: parse String value containing digits into an int.

**Options:**
- **a · correct answer** `Integer.parseInt(value)` — role: `correct`; valid in: java. parseInt returns a primitive int from numeric text.
- **b** `value.toInt()` — role: `otherLanguageTwin`; valid in: kotlin. Kotlin String has the toInt extension.
- **c** `String.valueOf(value)` — role: `semanticTrap`; valid in: none. This converts to String rather than parsing as int.
- **d** `Integer.toInt(value)` — role: `nearMiss`; valid in: none. Integer exposes parseInt, not toInt.

**Remember:** Java parses numeric text with Integer.parseInt(value).

**Answer-card reference rows:**
- **kotlin:** String to Int · `value.toInt()` · returns `Int` · example `"42".toInt()`
- **java:** String to Int · `Integer.parseInt(value)` · returns `int` · example `Integer.parseInt("42")`
- **kotlin:** Number to String · `value.toString()` · returns `String` · example `42.toString()`
- **java:** Number to String · `String.valueOf(value)` · returns `String` · example `String.valueOf(42)`

### 23. Kotlin · Convert common types

- **ID:** `syntax:everyday-syntax:conversions:kotlin:03`
- **Type:** translate
- **Difficulty:** medium
- **Trap round:** No

**Question:** Translate Java `String.valueOf(42)` into Kotlin.

**java snippet:**

```java
String text = String.valueOf(42);
```

**Options:**
- **a · correct answer** `42.toString()` — role: `correct`; valid in: kotlin. Kotlin converts a number to text with toString().
- **b** `42.toInt()` — role: `semanticTrap`; valid in: none. 42 is already an Int; this does not produce a String.
- **c** `String.valueOf(42)` — role: `otherLanguageTwin`; valid in: java. This is the Java conversion call from the prompt.
- **d** `42.asString()` — role: `nearMiss`; valid in: none. Kotlin has no standard asString conversion.

**Remember:** Kotlin Number.toString() produces its textual representation.

**Answer-card reference rows:**
- **kotlin:** Number to String · `value.toString()` · returns `String` · example `42.toString()`
- **java:** Number to String · `String.valueOf(value)` · returns `String` · example `String.valueOf(42)`

### 24. Java · Convert common types

- **ID:** `syntax:everyday-syntax:conversions:java:04`
- **Type:** translate
- **Difficulty:** medium
- **Trap round:** No

**Question:** Translate Kotlin `"42".toInt()` into Java.

**kotlin snippet:**

```kotlin
val number = "42".toInt()
```

**Options:**
- **a · correct answer** `Integer.parseInt("42")` — role: `correct`; valid in: java. Java parses the String with Integer.parseInt.
- **b** `String.valueOf("42")` — role: `semanticTrap`; valid in: none. This returns a String and does not parse an integer.
- **c** `"42".toInt()` — role: `otherLanguageTwin`; valid in: kotlin. toInt() is Kotlin String syntax.
- **d** `Integer.toInt("42")` — role: `nearMiss`; valid in: none. Java Integer has parseInt, not toInt.

**Remember:** Kotlin toInt() maps to Java Integer.parseInt().

**Answer-card reference rows:**
- **kotlin:** String to Int · `value.toInt()` · returns `Int` · example `"42".toInt()`
- **java:** String to Int · `Integer.parseInt(value)` · returns `int` · example `Integer.parseInt("42")`


## Strings

### 1. Kotlin · Find string length

- **ID:** `syntax:strings:string-length:kotlin:01`
- **Type:** predict
- **Difficulty:** easy
- **Trap round:** No

**Question:** What does this print for the text "Ada"?

**kotlin snippet:**

```kotlin
println("Ada".length)
```

**Options:**
- **a · correct answer** 3 — role: `correct`; valid in: not applicable. The String has three UTF-16 code units.
- **b** 2 — role: `semanticTrap`; valid in: not applicable. Length counts characters, not the gap between indexes.
- **c** Compile error: use length() — role: `otherLanguageTwin`; valid in: not applicable. Kotlin String length is a property.
- **d** Runtime error: no length property — role: `nearMiss`; valid in: not applicable. Kotlin String exposes length as an Int property.

**Remember:** Kotlin String length is a property; Java calls length().

**Answer-card reference rows:**
- **kotlin:** Character count · `text.length` · returns `Int` · example `input.length`
- **java:** Character count · `text.length()` · returns `int` · example `input.length()`

### 2. Java · Find string length

- **ID:** `syntax:strings:string-length:java:02`
- **Type:** chooseTool
- **Difficulty:** easy
- **Trap round:** No

**Question:** Java: get the character count of String text.

**Options:**
- **a · correct answer** `text.length()` — role: `correct`; valid in: java. Java String length is a method call.
- **b** `text.length` — role: `otherLanguageTwin`; valid in: kotlin. Kotlin reads String length as a property.
- **c** `text.size()` — role: `wrongReceiver`; valid in: none. String has no size method.
- **d** `text.getLength()` — role: `nearMiss`; valid in: none. Java String has no getLength method.

**Remember:** Java String uses length(); array length is the field without parentheses.

**Answer-card reference rows:**
- **kotlin:** Character count · `text.length` · returns `Int` · example `input.length`
- **java:** Character count · `text.length()` · returns `int` · example `input.length()`

### 3. Kotlin · Find string length

- **ID:** `syntax:strings:string-length:kotlin:03`
- **Type:** translate
- **Difficulty:** medium
- **Trap round:** No

**Question:** Translate Java `text.length()` to the Kotlin String property.

**java snippet:**

```java
int count = text.length();
```

**Options:**
- **a · correct answer** `text.length` — role: `correct`; valid in: kotlin. Kotlin String length is read as a property.
- **b** `text.length()` — role: `otherLanguageTwin`; valid in: java. This is the Java method form.
- **c** `text.size` — role: `wrongReceiver`; valid in: none. String length is not named size.
- **d** `text.count()` — role: `nearMiss`; valid in: none. String does not provide count() for its length.

**Remember:** Drop Java’s parentheses when reading Kotlin String.length.

**Answer-card reference rows:**
- **kotlin:** Character count · `text.length` · returns `Int` · example `input.length`
- **java:** Character count · `text.length()` · returns `int` · example `input.length()`

### 4. Java · Find string length

- **ID:** `syntax:strings:string-length:java:04`
- **Type:** translate
- **Difficulty:** medium
- **Trap round:** No

**Question:** Translate Kotlin `text.length` into Java String syntax.

**kotlin snippet:**

```kotlin
val count = text.length
```

**Options:**
- **a · correct answer** `text.length()` — role: `correct`; valid in: java. Java String length is a method.
- **b** `text.length` — role: `otherLanguageTwin`; valid in: kotlin. This is Kotlin property access.
- **c** `text.size()` — role: `wrongReceiver`; valid in: none. String has no size method.
- **d** `text.count` — role: `nearMiss`; valid in: none. Java String has no count field.

**Remember:** Kotlin length property becomes Java length() method.

**Answer-card reference rows:**
- **kotlin:** Character count · `text.length` · returns `Int` · example `input.length`
- **java:** Character count · `text.length()` · returns `int` · example `input.length()`

### 5. Kotlin · Change letter case

- **ID:** `syntax:strings:string-case:kotlin:01`
- **Type:** chooseTool
- **Difficulty:** easy
- **Trap round:** No

**Question:** Kotlin: convert String text to lowercase.

**Options:**
- **a · correct answer** `text.lowercase()` — role: `correct`; valid in: kotlin. Kotlin names the operation lowercase().
- **b** `text.toLowerCase(Locale.ROOT)` — role: `otherLanguageTwin`; valid in: java. This Java call uses a locale-independent lowercase conversion.
- **c** `text.lowercase` — role: `nearMiss`; valid in: none. lowercase is a function and needs parentheses.
- **d** `text.uppercase()` — role: `semanticTrap`; valid in: none. This changes letters to uppercase instead.

**Remember:** Kotlin uses lowercase()/uppercase(); String values are not mutated.

**Answer-card reference rows:**
- **kotlin:** Lowercase · `text.lowercase()` · returns `String` · example `"HELLO".lowercase()`
- **java:** Lowercase · `text.toLowerCase(Locale.ROOT)` · returns `String` · example `"HELLO".toLowerCase(Locale.ROOT)`
- **kotlin:** Uppercase · `text.uppercase()` · returns `String` · example `"hello".uppercase()`
- **java:** Uppercase · `text.toUpperCase(Locale.ROOT)` · returns `String` · example `"hello".toUpperCase(Locale.ROOT)`

### 6. Java · Change letter case

- **ID:** `syntax:strings:string-case:java:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Java: choose the most idiomatic uppercase conversion, independent of default locale.

**Options:**
- **a · correct answer** `text.toUpperCase(Locale.ROOT)` — role: `correct`; valid in: java. Locale.ROOT avoids locale-dependent case behavior.
- **b** `text.uppercase()` — role: `otherLanguageTwin`; valid in: kotlin. This is Kotlin String syntax.
- **c** `text.toUpperCase()` — role: `semanticTrap`; valid in: java. Default-locale casing can vary across environments.
- **d** `text.toUppercase(Locale.ROOT)` — role: `nearMiss`; valid in: none. Java method spelling is toUpperCase.

**Remember:** Use Java Locale.ROOT for stable case conversion.

**Answer-card reference rows:**
- **kotlin:** Lowercase · `text.lowercase()` · returns `String` · example `"HELLO".lowercase()`
- **java:** Lowercase · `text.toLowerCase(Locale.ROOT)` · returns `String` · example `"HELLO".toLowerCase(Locale.ROOT)`
- **kotlin:** Uppercase · `text.uppercase()` · returns `String` · example `"hello".uppercase()`
- **java:** Uppercase · `text.toUpperCase(Locale.ROOT)` · returns `String` · example `"hello".toUpperCase(Locale.ROOT)`

### 7. Kotlin · Change letter case

- **ID:** `syntax:strings:string-case:kotlin:03`
- **Type:** translate
- **Difficulty:** medium
- **Trap round:** No

**Question:** Translate Java text.toLowerCase(Locale.ROOT) to Kotlin.

**java snippet:**

```java
String normalized = text.toLowerCase(Locale.ROOT);
```

**Options:**
- **a · correct answer** `text.lowercase()` — role: `correct`; valid in: kotlin. Kotlin provides lowercase() as the String conversion.
- **b** `text.toLowerCase(Locale.ROOT)` — role: `otherLanguageTwin`; valid in: java. This is Java method syntax.
- **c** `text.uppercase()` — role: `semanticTrap`; valid in: none. This changes the text in the opposite direction.
- **d** `text.toLowercase()` — role: `nearMiss`; valid in: none. Kotlin spells it lowercase with a lowercase l.

**Remember:** Java toLowerCase(Locale.ROOT) maps to Kotlin lowercase().

**Answer-card reference rows:**
- **kotlin:** Lowercase · `text.lowercase()` · returns `String` · example `"HELLO".lowercase()`
- **java:** Lowercase · `text.toLowerCase(Locale.ROOT)` · returns `String` · example `"HELLO".toLowerCase(Locale.ROOT)`
- **kotlin:** Uppercase · `text.uppercase()` · returns `String` · example `"hello".uppercase()`
- **java:** Uppercase · `text.toUpperCase(Locale.ROOT)` · returns `String` · example `"hello".toUpperCase(Locale.ROOT)`

### 8. Java · Change letter case

- **ID:** `syntax:strings:string-case:java:04`
- **Type:** translate
- **Difficulty:** tricky
- **Trap round:** No

**Question:** Translate Kotlin text.uppercase() to locale-stable Java.

**kotlin snippet:**

```kotlin
val result = text.uppercase()
```

**Options:**
- **a · correct answer** `text.toUpperCase(Locale.ROOT)` — role: `correct`; valid in: java. Java uses toUpperCase and Locale.ROOT for locale stability.
- **b** `text.toLowerCase(Locale.ROOT)` — role: `semanticTrap`; valid in: none. This changes the text to lowercase.
- **c** `text.uppercase()` — role: `otherLanguageTwin`; valid in: kotlin. This is Kotlin String syntax.
- **d** `text.uppercase(Locale.ROOT)` — role: `nearMiss`; valid in: none. Java method name is toUpperCase.

**Remember:** Kotlin uppercase() maps to Java toUpperCase(Locale.ROOT).

**Answer-card reference rows:**
- **kotlin:** Lowercase · `text.lowercase()` · returns `String` · example `"HELLO".lowercase()`
- **java:** Lowercase · `text.toLowerCase(Locale.ROOT)` · returns `String` · example `"HELLO".toLowerCase(Locale.ROOT)`
- **kotlin:** Uppercase · `text.uppercase()` · returns `String` · example `"hello".uppercase()`
- **java:** Uppercase · `text.toUpperCase(Locale.ROOT)` · returns `String` · example `"hello".toUpperCase(Locale.ROOT)`

### 9. Kotlin · Compare string contents

- **ID:** `syntax:strings:string-equality:kotlin:01`
- **Type:** predict
- **Difficulty:** easy
- **Trap round:** No

**Question:** What does this Kotlin content comparison print?

**kotlin snippet:**

```kotlin
val first = "cat"
val second = "cat"
println(first == second)
```

**Options:**
- **a · correct answer** true — role: `correct`; valid in: not applicable. Kotlin == compares String contents.
- **b** false — role: `semanticTrap`; valid in: not applicable. Kotlin == is structural equality, not reference identity.
- **c** Compile error: use equals() — role: `otherLanguageTwin`; valid in: not applicable. Kotlin supports == for content equality.
- **d** null — role: `nearMiss`; valid in: not applicable. Comparing two non-null Strings returns Boolean.

**Remember:** Kotlin == compares String content; Java uses equals().

**Answer-card reference rows:**
- **kotlin:** Equal content · `first == second` · returns `Boolean` · example `"cat" == "cat"`
- **java:** Equal content · `first.equals(second)` · returns `boolean` · example `"cat".equals("cat")`

### 10. Java · Compare string contents

- **ID:** `syntax:strings:string-equality:java:02`
- **Type:** predict
- **Difficulty:** tricky
- **Trap round:** No

**Question:** What does this Java == comparison test?

**java snippet:**

```java
String first = new String("cat");
String second = new String("cat");
System.out.println(first == second);
```

**Options:**
- **a · correct answer** false: the two objects are distinct — role: `correct`; valid in: not applicable. Java == compares object references for Strings.
- **b** true: their text is equal — role: `semanticTrap`; valid in: not applicable. Use equals() to compare String contents in Java.
- **c** Compile error: String has no == — role: `otherLanguageTwin`; valid in: not applicable. Java permits == but compares references.
- **d** The result is always true for Strings — role: `nearMiss`; valid in: not applicable. new String creates distinct objects in this example.

**Remember:** Java String == compares references; equals() compares content.

**Answer-card reference rows:**
- **kotlin:** Equal content · `first == second` · returns `Boolean` · example `"cat" == "cat"`
- **java:** Equal content · `first.equals(second)` · returns `boolean` · example `"cat".equals("cat")`

### 11. Kotlin · Compare string contents

- **ID:** `syntax:strings:string-equality:kotlin:03`
- **Type:** translate
- **Difficulty:** tricky
- **Trap round:** No

**Question:** Translate Java first.equals(second) into the most idiomatic Kotlin content comparison.

**java snippet:**

```java
boolean same = first.equals(second);
```

**Options:**
- **a · correct answer** `first == second` — role: `correct`; valid in: kotlin, java. Kotlin == performs structural String equality.
- **b** `first === second` — role: `semanticTrap`; valid in: kotlin. Kotlin === tests whether references are identical.
- **c** `first.equals(second)` — role: `otherLanguageTwin`; valid in: kotlin, java. This Java-style call also works in Kotlin, but == is idiomatic.
- **d** `first.contentEquals` — role: `nearMiss`; valid in: none. contentEquals requires an argument and is not the equality operator.

**Remember:** Use Kotlin == for String contents; === is reference identity.

**Answer-card reference rows:**
- **kotlin:** Equal content · `first == second` · returns `Boolean` · example `"cat" == "cat"`
- **java:** Equal content · `first.equals(second)` · returns `boolean` · example `"cat".equals("cat")`

### 12. Java · Compare string contents

- **ID:** `syntax:strings:string-equality:java:04`
- **Type:** translate
- **Difficulty:** tricky
- **Trap round:** No

**Question:** Translate Kotlin `first == second` to the most idiomatic Java String content comparison.

**kotlin snippet:**

```kotlin
val same = first == second
```

**Options:**
- **a · correct answer** `first.equals(second)` — role: `correct`; valid in: java. Java equals compares String contents.
- **b** `first == second` — role: `otherLanguageTwin`; valid in: java, kotlin. In Java this compares object references, not String contents.
- **c** `first.equalsIgnoreCase(second)` — role: `semanticTrap`; valid in: java. This ignores case, unlike Kotlin ==.
- **d** `first.compare(second)` — role: `nearMiss`; valid in: none. String has no compare instance method.

**Remember:** Kotlin == maps to Java equals() when comparing String content.

**Answer-card reference rows:**
- **kotlin:** Equal content · `first == second` · returns `Boolean` · example `"cat" == "cat"`
- **java:** Equal content · `first.equals(second)` · returns `boolean` · example `"cat".equals("cat")`

### 13. Kotlin · Search within a string

- **ID:** `syntax:strings:string-search:kotlin:01`
- **Type:** chooseTool
- **Difficulty:** easy
- **Trap round:** No

**Question:** Kotlin: check whether text begins with prefix.

**Options:**
- **a · correct answer** `text.startsWith(prefix)` — role: `correct`; valid in: kotlin, java. startsWith checks the beginning of the String.
- **b** `text.endsWith(prefix)` — role: `semanticTrap`; valid in: none. This checks the other end of the String.
- **c** `text.contains(prefix)` — role: `wrongReceiver`; valid in: none. contains checks anywhere, not specifically the start.
- **d** `text.startWith(prefix)` — role: `nearMiss`; valid in: none. The method name is startsWith with an s.

**Remember:** startsWith and endsWith test boundaries; contains searches anywhere.

**Answer-card reference rows:**
- **kotlin:** Contains text · `text.contains(part)` · returns `Boolean` · example `"revision".contains("vis")`
- **java:** Contains text · `text.contains(part)` · returns `boolean` · example `"revision".contains("vis")`
- **kotlin:** Starts with · `text.startsWith(prefix)` · returns `Boolean` · example `"revision".startsWith("re")`
- **java:** Starts with · `text.startsWith(prefix)` · returns `boolean` · example `"revision".startsWith("re")`
- **kotlin:** Ends with · `text.endsWith(suffix)` · returns `Boolean` · example `"revision".endsWith("ion")`
- **java:** Ends with · `text.endsWith(suffix)` · returns `boolean` · example `"revision".endsWith("ion")`

### 14. Java · Search within a string

- **ID:** `syntax:strings:string-search:java:02`
- **Type:** chooseTool
- **Difficulty:** easy
- **Trap round:** No

**Question:** Java: check that text ends with suffix.

**Options:**
- **a · correct answer** `text.endsWith(suffix)` — role: `correct`; valid in: java, kotlin. endsWith checks the final characters.
- **b** `text.startsWith(suffix)` — role: `semanticTrap`; valid in: none. This checks the beginning instead.
- **c** `text.contains(suffix)` — role: `wrongReceiver`; valid in: none. contains does not require the match to be at the end.
- **d** `text.endsWith[suffix]` — role: `nearMiss`; valid in: none. endsWith is a method call, not an index operation.

**Remember:** Java and Kotlin both use startsWith/endsWith for boundary checks.

**Answer-card reference rows:**
- **kotlin:** Contains text · `text.contains(part)` · returns `Boolean` · example `"revision".contains("vis")`
- **java:** Contains text · `text.contains(part)` · returns `boolean` · example `"revision".contains("vis")`
- **kotlin:** Starts with · `text.startsWith(prefix)` · returns `Boolean` · example `"revision".startsWith("re")`
- **java:** Starts with · `text.startsWith(prefix)` · returns `boolean` · example `"revision".startsWith("re")`
- **kotlin:** Ends with · `text.endsWith(suffix)` · returns `Boolean` · example `"revision".endsWith("ion")`
- **java:** Ends with · `text.endsWith(suffix)` · returns `boolean` · example `"revision".endsWith("ion")`

### 15. Kotlin · Search within a string

- **ID:** `syntax:strings:string-search:kotlin:03`
- **Type:** translate
- **Difficulty:** medium
- **Trap round:** No

**Question:** Translate Java `text.contains(part)` to the Kotlin String check.

**java snippet:**

```java
boolean found = text.contains(part);
```

**Options:**
- **a · correct answer** `text.contains(part)` — role: `correct`; valid in: kotlin, java. Kotlin String contains uses the same method spelling.
- **b** `text.startsWith(part)` — role: `semanticTrap`; valid in: none. This only matches when part is at the beginning.
- **c** `text.contains(part, true)` — role: `otherLanguageTwin`; valid in: none. This Kotlin overload changes the requested case-sensitive check.
- **d** `text.has(part)` — role: `nearMiss`; valid in: none. String has no has method.

**Remember:** String contains has the same spelling in Kotlin and Java.

**Answer-card reference rows:**
- **kotlin:** Contains text · `text.contains(part)` · returns `Boolean` · example `"revision".contains("vis")`
- **java:** Contains text · `text.contains(part)` · returns `boolean` · example `"revision".contains("vis")`
- **kotlin:** Starts with · `text.startsWith(prefix)` · returns `Boolean` · example `"revision".startsWith("re")`
- **java:** Starts with · `text.startsWith(prefix)` · returns `boolean` · example `"revision".startsWith("re")`
- **kotlin:** Ends with · `text.endsWith(suffix)` · returns `Boolean` · example `"revision".endsWith("ion")`
- **java:** Ends with · `text.endsWith(suffix)` · returns `boolean` · example `"revision".endsWith("ion")`

### 16. Java · Search within a string

- **ID:** `syntax:strings:string-search:java:04`
- **Type:** translate
- **Difficulty:** medium
- **Trap round:** No

**Question:** Translate Kotlin `text.startsWith(prefix)` into Java.

**kotlin snippet:**

```kotlin
val begins = text.startsWith(prefix)
```

**Options:**
- **a · correct answer** `text.startsWith(prefix)` — role: `correct`; valid in: java, kotlin. Java and Kotlin share this String method name.
- **b** `text.endsWith(prefix)` — role: `semanticTrap`; valid in: none. This checks the end instead of the beginning.
- **c** `text.startsWith(prefix, true)` — role: `otherLanguageTwin`; valid in: kotlin. The ignoreCase overload is Kotlin-specific.
- **d** `text.beginsWith(prefix)` — role: `nearMiss`; valid in: none. Java String has startsWith, not beginsWith.

**Remember:** startsWith/endsWith names are shared across Kotlin and Java.

**Answer-card reference rows:**
- **kotlin:** Contains text · `text.contains(part)` · returns `Boolean` · example `"revision".contains("vis")`
- **java:** Contains text · `text.contains(part)` · returns `boolean` · example `"revision".contains("vis")`
- **kotlin:** Starts with · `text.startsWith(prefix)` · returns `Boolean` · example `"revision".startsWith("re")`
- **java:** Starts with · `text.startsWith(prefix)` · returns `boolean` · example `"revision".startsWith("re")`
- **kotlin:** Ends with · `text.endsWith(suffix)` · returns `Boolean` · example `"revision".endsWith("ion")`
- **java:** Ends with · `text.endsWith(suffix)` · returns `boolean` · example `"revision".endsWith("ion")`

### 17. Kotlin · Remove surrounding whitespace

- **ID:** `syntax:strings:string-trim:kotlin:01`
- **Type:** predict
- **Difficulty:** easy
- **Trap round:** No

**Question:** What does trim() return for this String?

**kotlin snippet:**

```kotlin
println("  hello  ".trim())
```

**Options:**
- **a · correct answer** "hello" — role: `correct`; valid in: not applicable. trim removes surrounding whitespace on both ends.
- **b** "  hello  " — role: `semanticTrap`; valid in: not applicable. The returned String has the outer whitespace removed.
- **c** Compile error: use strip() — role: `otherLanguageTwin`; valid in: not applicable. strip is the Java spelling; Kotlin provides trim().
- **d** "hello  " — role: `nearMiss`; valid in: not applicable. That would remove leading whitespace only.

**Remember:** Kotlin trim() removes both ends; trimStart/trimEnd remove one side.

**Answer-card reference rows:**
- **kotlin:** Both ends · `text.trim()` · returns `String` · example `"  hello  ".trim()`
- **java:** Both ends · `text.strip()` · returns `String` · example `"  hello  ".strip()`
- **kotlin:** Leading whitespace · `text.trimStart()` · returns `String` · example `"  hello  ".trimStart()`
- **java:** Leading whitespace · `text.stripLeading()` · returns `String` · example `"  hello  ".stripLeading()`
- **kotlin:** Trailing whitespace · `text.trimEnd()` · returns `String` · example `"  hello  ".trimEnd()`
- **java:** Trailing whitespace · `text.stripTrailing()` · returns `String` · example `"  hello  ".stripTrailing()`

### 18. Java · Remove surrounding whitespace

- **ID:** `syntax:strings:string-trim:java:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Java 11+: remove only leading whitespace from text.

**Options:**
- **a · correct answer** `text.stripLeading()` — role: `correct`; valid in: java. stripLeading removes whitespace only from the beginning.
- **b** `text.trimStart()` — role: `otherLanguageTwin`; valid in: kotlin. Kotlin uses trimStart() for leading whitespace.
- **c** `text.stripTrailing()` — role: `semanticTrap`; valid in: none. This removes the whitespace at the opposite end.
- **d** `text.stripLead()` — role: `nearMiss`; valid in: none. The Java method is stripLeading().

**Remember:** Java uses strip(), stripLeading(), and stripTrailing().

**Answer-card reference rows:**
- **kotlin:** Both ends · `text.trim()` · returns `String` · example `"  hello  ".trim()`
- **java:** Both ends · `text.strip()` · returns `String` · example `"  hello  ".strip()`
- **kotlin:** Leading whitespace · `text.trimStart()` · returns `String` · example `"  hello  ".trimStart()`
- **java:** Leading whitespace · `text.stripLeading()` · returns `String` · example `"  hello  ".stripLeading()`
- **kotlin:** Trailing whitespace · `text.trimEnd()` · returns `String` · example `"  hello  ".trimEnd()`
- **java:** Trailing whitespace · `text.stripTrailing()` · returns `String` · example `"  hello  ".stripTrailing()`

### 19. Kotlin · Remove surrounding whitespace

- **ID:** `syntax:strings:string-trim:kotlin:03`
- **Type:** translate
- **Difficulty:** medium
- **Trap round:** No

**Question:** Translate Java `text.stripTrailing()` into Kotlin.

**java snippet:**

```java
String clean = text.stripTrailing();
```

**Options:**
- **a · correct answer** `text.trimEnd()` — role: `correct`; valid in: kotlin. Kotlin trimEnd removes trailing whitespace.
- **b** `text.trim()` — role: `semanticTrap`; valid in: none. trim removes both leading and trailing whitespace.
- **c** `text.stripTrailing()` — role: `otherLanguageTwin`; valid in: java. This is the Java method spelling.
- **d** `text.trimTail()` — role: `nearMiss`; valid in: none. Kotlin String has trimEnd(), not trimTail().

**Remember:** Java stripTrailing() maps to Kotlin trimEnd().

**Answer-card reference rows:**
- **kotlin:** Both ends · `text.trim()` · returns `String` · example `"  hello  ".trim()`
- **java:** Both ends · `text.strip()` · returns `String` · example `"  hello  ".strip()`
- **kotlin:** Leading whitespace · `text.trimStart()` · returns `String` · example `"  hello  ".trimStart()`
- **java:** Leading whitespace · `text.stripLeading()` · returns `String` · example `"  hello  ".stripLeading()`
- **kotlin:** Trailing whitespace · `text.trimEnd()` · returns `String` · example `"  hello  ".trimEnd()`
- **java:** Trailing whitespace · `text.stripTrailing()` · returns `String` · example `"  hello  ".stripTrailing()`

### 20. Java · Remove surrounding whitespace

- **ID:** `syntax:strings:string-trim:java:04`
- **Type:** translate
- **Difficulty:** medium
- **Trap round:** No

**Question:** Translate Kotlin `text.trim()` into Java 11+.

**kotlin snippet:**

```kotlin
val clean = text.trim()
```

**Options:**
- **a · correct answer** `text.strip()` — role: `correct`; valid in: java. Java strip removes leading and trailing Unicode whitespace.
- **b** `text.stripLeading()` — role: `semanticTrap`; valid in: none. This removes only leading whitespace.
- **c** `text.trim()` — role: `otherLanguageTwin`; valid in: kotlin. This is the Kotlin call shown in the prompt.
- **d** `text.removeWhitespace()` — role: `nearMiss`; valid in: none. Java String has no removeWhitespace method.

**Remember:** Kotlin trim() corresponds to Java 11+ strip().

**Answer-card reference rows:**
- **kotlin:** Both ends · `text.trim()` · returns `String` · example `"  hello  ".trim()`
- **java:** Both ends · `text.strip()` · returns `String` · example `"  hello  ".strip()`
- **kotlin:** Leading whitespace · `text.trimStart()` · returns `String` · example `"  hello  ".trimStart()`
- **java:** Leading whitespace · `text.stripLeading()` · returns `String` · example `"  hello  ".stripLeading()`
- **kotlin:** Trailing whitespace · `text.trimEnd()` · returns `String` · example `"  hello  ".trimEnd()`
- **java:** Trailing whitespace · `text.stripTrailing()` · returns `String` · example `"  hello  ".stripTrailing()`

### 21. Kotlin · Replace text

- **ID:** `syntax:strings:string-replace:kotlin:01`
- **Type:** predict
- **Difficulty:** easy
- **Trap round:** No

**Question:** What String is returned by this replacement?

**kotlin snippet:**

```kotlin
println("red fox".replace("red", "blue"))
```

**Options:**
- **a · correct answer** "blue fox" — role: `correct`; valid in: not applicable. replace substitutes the matching literal text.
- **b** "red fox" — role: `semanticTrap`; valid in: not applicable. replace returns a new String with the match changed.
- **c** "blue" — role: `otherLanguageTwin`; valid in: not applicable. replace keeps the unmatched suffix of the original text.
- **d** Compile error: replace mutates text — role: `nearMiss`; valid in: not applicable. String replace returns a new String; it does not mutate.

**Remember:** Kotlin and Java String replace return a new String.

**Answer-card reference rows:**
- **kotlin:** Replace literal text · `text.replace(old, new)` · returns `String` · example `"red fox".replace("red", "blue")`
- **java:** Replace literal text · `text.replace(target, replacement)` · returns `String` · example `"red fox".replace("red", "blue")`

### 22. Java · Replace text

- **ID:** `syntax:strings:string-replace:java:02`
- **Type:** chooseTool
- **Difficulty:** easy
- **Trap round:** No

**Question:** Java: choose the most idiomatic way to replace literal "red" with "blue".

**Options:**
- **a · correct answer** `text.replace("red", "blue")` — role: `correct`; valid in: java, kotlin. replace(CharSequence, CharSequence) substitutes literal text.
- **b** `text.replaceAll("red", "blue")` — role: `otherLanguageTwin`; valid in: java. Java replaceAll uses regex and is not the literal-replacement idiom.
- **c** `text.replace("blue", "red")` — role: `semanticTrap`; valid in: none. The arguments are reversed and replace blue with red.
- **d** `text.substitute("red", "blue")` — role: `nearMiss`; valid in: none. String has replace, not substitute.

**Remember:** Use replace for literal text; Java replaceAll treats its pattern as regex.

**Answer-card reference rows:**
- **kotlin:** Replace literal text · `text.replace(old, new)` · returns `String` · example `"red fox".replace("red", "blue")`
- **java:** Replace literal text · `text.replace(target, replacement)` · returns `String` · example `"red fox".replace("red", "blue")`

### 23. Kotlin · Replace text

- **ID:** `syntax:strings:string-replace:kotlin:03`
- **Type:** translate
- **Difficulty:** medium
- **Trap round:** No

**Question:** Translate Java literal replacement of "red" with "blue" to Kotlin.

**java snippet:**

```java
text.replace("red", "blue")
```

**Options:**
- **a · correct answer** `text.replace("red", "blue")` — role: `correct`; valid in: kotlin, java. Kotlin and Java share this literal replace call.
- **b** `text.replace("blue", "red")` — role: `semanticTrap`; valid in: none. This reverses the old and new values.
- **c** `text.replaceAll("red", "blue")` — role: `otherLanguageTwin`; valid in: java. Java replaceAll is regex-based; Kotlin String has no replaceAll.
- **d** `text.replaceText("red", "blue")` — role: `nearMiss`; valid in: none. Neither String API uses replaceText.

**Remember:** The literal replace call is shared between Kotlin and Java.

**Answer-card reference rows:**
- **kotlin:** Replace literal text · `text.replace(old, new)` · returns `String` · example `"red fox".replace("red", "blue")`
- **java:** Replace literal text · `text.replace(target, replacement)` · returns `String` · example `"red fox".replace("red", "blue")`

### 24. Java · Replace text

- **ID:** `syntax:strings:string-replace:java:04`
- **Type:** translate
- **Difficulty:** tricky
- **Trap round:** No

**Question:** Translate Kotlin `text.replace(old, new)` to Java literal replacement.

**kotlin snippet:**

```kotlin
val updated = text.replace(old, new)
```

**Options:**
- **a · correct answer** `text.replace(old, new)` — role: `correct`; valid in: java, kotlin. Java String replace also performs literal replacement.
- **b** `text.replaceAll(old, new)` — role: `semanticTrap`; valid in: none. replaceAll treats old as a regular expression in Java.
- **c** `text.replaceFirst(old, new)` — role: `semanticTrap`; valid in: none. This replaces only the first matching occurrence.
- **d** `text.replaceText(old, new)` — role: `nearMiss`; valid in: none. Java String has no replaceText method.

**Remember:** Use replace, not replaceAll, when the Java pattern is literal text.

**Answer-card reference rows:**
- **kotlin:** Replace literal text · `text.replace(old, new)` · returns `String` · example `"red fox".replace("red", "blue")`
- **java:** Replace literal text · `text.replace(target, replacement)` · returns `String` · example `"red fox".replace("red", "blue")`

### 25. Kotlin · Split into parts

- **ID:** `syntax:strings:string-split:kotlin:01`
- **Type:** chooseTool
- **Difficulty:** easy
- **Trap round:** No

**Question:** Kotlin: split comma-separated text using comma as a literal delimiter.

**Options:**
- **a · correct answer** `text.split(",")` — role: `correct`; valid in: kotlin, java. Kotlin split accepts the delimiter String.
- **b** `text.split(Regex("\\s+"))` — role: `semanticTrap`; valid in: none. This splits on whitespace instead of the requested comma.
- **c** `text.splitBy(",")` — role: `nearMiss`; valid in: none. Kotlin String has split(), not splitBy().
- **d** `text.divide(",")` — role: `otherLanguageTwin`; valid in: none. Neither Kotlin nor Java String defines divide().

**Remember:** Kotlin split(delimiter) uses the String delimiter supplied.

**Answer-card reference rows:**
- **kotlin:** Split by delimiter · `text.split(delimiter)` · returns `List<String>` · example `"red,blue".split(",")`
- **java:** Split by regex · `text.split(regex)` · returns `String[]` · example `"red,blue".split(",")`

### 26. Java · Split into parts

- **ID:** `syntax:strings:string-split:java:02`
- **Type:** predict
- **Difficulty:** tricky
- **Trap round:** No

**Question:** How many parts does Java split produce for this comma-separated text?

**java snippet:**

```java
String[] parts = "red,blue".split(",");
System.out.println(parts.length);
```

**Options:**
- **a · correct answer** 2 — role: `correct`; valid in: not applicable. Comma is a literal character in this regex, separating two values.
- **b** 1 — role: `semanticTrap`; valid in: not applicable. The comma matches and splits the input into two parts.
- **c** Compile error: split needs Pattern — role: `otherLanguageTwin`; valid in: not applicable. Java String provides split(String regex).
- **d** 3 — role: `nearMiss`; valid in: not applicable. There is one delimiter, producing two parts.

**Remember:** Java split takes a regex; quote regex metacharacter delimiters.

**Answer-card reference rows:**
- **kotlin:** Split by delimiter · `text.split(delimiter)` · returns `List<String>` · example `"red,blue".split(",")`
- **java:** Split by regex · `text.split(regex)` · returns `String[]` · example `"red,blue".split(",")`

### 27. Kotlin · Split into parts

- **ID:** `syntax:strings:string-split:kotlin:03`
- **Type:** translate
- **Difficulty:** medium
- **Trap round:** No

**Question:** Translate Java `text.split(",")` into Kotlin delimiter splitting.

**java snippet:**

```java
String[] parts = text.split(",");
```

**Options:**
- **a · correct answer** `text.split(",")` — role: `correct`; valid in: kotlin, java. Kotlin String split accepts a comma delimiter.
- **b** `text.split(Regex("\\s+"))` — role: `semanticTrap`; valid in: none. This splits on whitespace rather than the comma.
- **c** `text.split(Pattern.quote(","))` — role: `otherLanguageTwin`; valid in: java. Java can quote a delimiter before passing it to split.
- **d** `text.toList(",")` — role: `nearMiss`; valid in: none. toList does not split a String by a delimiter.

**Remember:** For a plain comma, the split call is identical in both languages.

**Answer-card reference rows:**
- **kotlin:** Split by delimiter · `text.split(delimiter)` · returns `List<String>` · example `"red,blue".split(",")`
- **java:** Split by regex · `text.split(regex)` · returns `String[]` · example `"red,blue".split(",")`

### 28. Java · Split into parts

- **ID:** `syntax:strings:string-split:java:04`
- **Type:** translate
- **Difficulty:** tricky
- **Trap round:** No

**Question:** Translate Kotlin `text.split(",")` to the most idiomatic Java form.

**kotlin snippet:**

```kotlin
val parts = text.split(",")
```

**Options:**
- **a · correct answer** `text.split(",")` — role: `correct`; valid in: java, kotlin. Java String split accepts the comma as a regex.
- **b** `text.split(Pattern.quote(","))` — role: `semanticTrap`; valid in: java. This is also valid and safer for arbitrary delimiters.
- **c** `text.split(Regex(","))` — role: `otherLanguageTwin`; valid in: kotlin. Kotlin can use its Regex overload for splitting.
- **d** `text.splitBy(",")` — role: `nearMiss`; valid in: none. Java String has no splitBy method.

**Remember:** Java split treats its argument as regex; comma needs no escaping.

**Answer-card reference rows:**
- **kotlin:** Split by delimiter · `text.split(delimiter)` · returns `List<String>` · example `"red,blue".split(",")`
- **java:** Split by regex · `text.split(regex)` · returns `String[]` · example `"red,blue".split(",")`

### 29. Kotlin · Get a character by index

- **ID:** `syntax:strings:string-character:kotlin:01`
- **Type:** chooseTool
- **Difficulty:** easy
- **Trap round:** No

**Question:** Kotlin: read the character at index 0 from String text.

**Options:**
- **a · correct answer** `text[0]` — role: `correct`; valid in: kotlin. Kotlin String supports bracket indexing.
- **b** `text.charAt(0)` — role: `otherLanguageTwin`; valid in: java. Java String uses charAt(index).
- **c** `text.get(0)` — role: `nearMiss`; valid in: none. Kotlin String character access uses brackets.
- **d** `text[1]` — role: `semanticTrap`; valid in: none. This reads the second character, not index 0.

**Remember:** Kotlin String uses brackets; Java String calls charAt(index).

**Answer-card reference rows:**
- **kotlin:** Character at index · `text[index]` · returns `Char` · example `"hello"[0]`
- **java:** Character at index · `text.charAt(index)` · returns `char` · example `"hello".charAt(0)`

### 30. Java · Get a character by index

- **ID:** `syntax:strings:string-character:java:02`
- **Type:** spotBug
- **Difficulty:** easy
- **Trap round:** No

**Question:** Which expression does not compile for Java String text?

**java snippet:**

```java
String text = "hello";
```

**Options:**
- **a** `text.charAt(0)` — role: `otherLanguageTwin`; valid in: java. Java String reads characters with charAt(index).
- **b** `text.substring(0, 1)` — role: `wrongReceiver`; valid in: java. substring returns a String range in Java.
- **c · correct answer** `text[0]` — role: `correct`; valid in: none. Java String is not an array and has no bracket indexing.
- **d** `text.length()` — role: `wrongReceiver`; valid in: java. Java String length() is valid.

**Remember:** Java String needs charAt(index); brackets are for arrays and lists.

**Answer-card reference rows:**
- **kotlin:** Character at index · `text[index]` · returns `Char` · example `"hello"[0]`
- **java:** Character at index · `text.charAt(index)` · returns `char` · example `"hello".charAt(0)`

### 31. Kotlin · Get a character by index

- **ID:** `syntax:strings:string-character:kotlin:03`
- **Type:** translate
- **Difficulty:** medium
- **Trap round:** No

**Question:** Translate Java `text.charAt(index)` to Kotlin.

**java snippet:**

```java
char first = text.charAt(index);
```

**Options:**
- **a · correct answer** `text[index]` — role: `correct`; valid in: kotlin. Kotlin String indexing returns the character at that position.
- **b** `text.charAt(index)` — role: `otherLanguageTwin`; valid in: java. This is Java String syntax.
- **c** `text.substring(index)` — role: `semanticTrap`; valid in: none. This returns a String suffix, not one character.
- **d** `text.getChar(index)` — role: `nearMiss`; valid in: none. Kotlin String has no getChar method.

**Remember:** Translate Java charAt(i) to Kotlin text[i].

**Answer-card reference rows:**
- **kotlin:** Character at index · `text[index]` · returns `Char` · example `"hello"[0]`
- **java:** Character at index · `text.charAt(index)` · returns `char` · example `"hello".charAt(0)`

### 32. Java · Get a character by index

- **ID:** `syntax:strings:string-character:java:04`
- **Type:** translate
- **Difficulty:** medium
- **Trap round:** No

**Question:** Translate Kotlin `text[index]` to Java String character access.

**kotlin snippet:**

```kotlin
val first = text[index]
```

**Options:**
- **a · correct answer** `text.charAt(index)` — role: `correct`; valid in: java. Java String returns a char with charAt(index).
- **b** `text[index]` — role: `otherLanguageTwin`; valid in: kotlin. This is Kotlin String indexing syntax.
- **c** `text.substring(index, index + 1)` — role: `semanticTrap`; valid in: none. This returns a one-character String, not a char.
- **d** `text.characterAt(index)` — role: `nearMiss`; valid in: none. Java String calls this method charAt.

**Remember:** Java charAt returns char; substring returns String.

**Answer-card reference rows:**
- **kotlin:** Character at index · `text[index]` · returns `Char` · example `"hello"[0]`
- **java:** Character at index · `text.charAt(index)` · returns `char` · example `"hello".charAt(0)`

### 33. Kotlin · Get part of a string

- **ID:** `syntax:strings:string-substring:kotlin:01`
- **Type:** predict
- **Difficulty:** easy
- **Trap round:** No

**Question:** What does substring(1, 4) return from "hello"?

**kotlin snippet:**

```kotlin
println("hello".substring(1, 4))
```

**Options:**
- **a · correct answer** "ell" — role: `correct`; valid in: not applicable. The range includes indexes 1, 2, and 3; end 4 is exclusive.
- **b** "ello" — role: `semanticTrap`; valid in: not applicable. Index 4 is excluded from the end-exclusive range.
- **c** "hel" — role: `otherLanguageTwin`; valid in: not applicable. The start index is 1, so index 0 is not included.
- **d** IndexOutOfBoundsException — role: `nearMiss`; valid in: not applicable. Both indexes are valid for this five-character String.

**Remember:** String substring uses inclusive start and exclusive end in both languages.

**Answer-card reference rows:**
- **kotlin:** Start inclusive, end exclusive · `text.substring(start, end)` · returns `String` · example `"hello".substring(1, 4)`
- **java:** Start inclusive, end exclusive · `text.substring(start, end)` · returns `String` · example `"hello".substring(1, 4)`

### 34. Java · Get part of a string

- **ID:** `syntax:strings:string-substring:java:02`
- **Type:** chooseTool
- **Difficulty:** easy
- **Trap round:** No

**Question:** Java: get characters at indexes 1 and 2 from String text.

**Options:**
- **a · correct answer** `text.substring(1, 3)` — role: `correct`; valid in: java, kotlin. End 3 is exclusive, returning indexes 1 and 2.
- **b** `text.substring(1, 2)` — role: `semanticTrap`; valid in: none. This returns only index 1.
- **c** `text.subString(1, 3)` — role: `nearMiss`; valid in: none. Java method names are case-sensitive: substring.
- **d** `text.slice(1, 3)` — role: `otherLanguageTwin`; valid in: none. slice is not the Java String range method.

**Remember:** To include index 2, pass 3 as the exclusive end.

**Answer-card reference rows:**
- **kotlin:** Start inclusive, end exclusive · `text.substring(start, end)` · returns `String` · example `"hello".substring(1, 4)`
- **java:** Start inclusive, end exclusive · `text.substring(start, end)` · returns `String` · example `"hello".substring(1, 4)`

### 35. Kotlin · Get part of a string

- **ID:** `syntax:strings:string-substring:kotlin:03`
- **Type:** translate
- **Difficulty:** tricky
- **Trap round:** No

**Question:** Translate Java `text.substring(2, 5)` to Kotlin.

**java snippet:**

```java
String part = text.substring(2, 5);
```

**Options:**
- **a · correct answer** `text.substring(2, 5)` — role: `correct`; valid in: kotlin, java. Kotlin uses the same end-exclusive substring indexes.
- **b** `text.substring(2, 4)` — role: `semanticTrap`; valid in: none. This omits the character at index 4.
- **c** `text.substring(2..5)` — role: `semanticTrap`; valid in: none. Kotlin ranges include index 5, unlike the requested exclusive end.
- **d** `text.slice(2..5)` — role: `nearMiss`; valid in: none. This does not match the two-index substring reference form.

**Remember:** Kotlin and Java both use substring(start, end), with end exclusive.

**Answer-card reference rows:**
- **kotlin:** Start inclusive, end exclusive · `text.substring(start, end)` · returns `String` · example `"hello".substring(1, 4)`
- **java:** Start inclusive, end exclusive · `text.substring(start, end)` · returns `String` · example `"hello".substring(1, 4)`

### 36. Java · Get part of a string

- **ID:** `syntax:strings:string-substring:java:04`
- **Type:** translate
- **Difficulty:** medium
- **Trap round:** No

**Question:** Translate Kotlin `text.substring(0, 3)` into Java.

**kotlin snippet:**

```kotlin
val prefix = text.substring(0, 3)
```

**Options:**
- **a · correct answer** `text.substring(0, 3)` — role: `correct`; valid in: java, kotlin. Java uses the same end-exclusive substring call.
- **b** `text.substring(0, 2)` — role: `semanticTrap`; valid in: none. This returns only indexes 0 and 1.
- **c** `text.substring(0..3)` — role: `otherLanguageTwin`; valid in: kotlin. This Kotlin range overload includes index 3.
- **d** `text.subSequence(0, 3)` — role: `nearMiss`; valid in: none. This returns CharSequence rather than the String method requested.

**Remember:** The substring syntax is shared; the end index remains exclusive.

**Answer-card reference rows:**
- **kotlin:** Start inclusive, end exclusive · `text.substring(start, end)` · returns `String` · example `"hello".substring(1, 4)`
- **java:** Start inclusive, end exclusive · `text.substring(start, end)` · returns `String` · example `"hello".substring(1, 4)`

### 37. Kotlin · Check whether a string is empty or blank

- **ID:** `syntax:strings:string-empty-blank:kotlin:01`
- **Type:** predict
- **Difficulty:** easy
- **Trap round:** No

**Question:** Does isBlank() return true for a whitespace-only String?

**kotlin snippet:**

```kotlin
println("   ".isBlank())
```

**Options:**
- **a · correct answer** true — role: `correct`; valid in: not applicable. isBlank is true when the text is empty or only whitespace.
- **b** false — role: `semanticTrap`; valid in: not applicable. Whitespace-only text is blank even though it is not empty.
- **c** Compile error: use isEmpty() — role: `otherLanguageTwin`; valid in: not applicable. Kotlin String provides isBlank().
- **d** null — role: `nearMiss`; valid in: not applicable. isBlank always returns a Boolean.

**Remember:** Empty means zero characters; blank also includes whitespace-only strings.

**Answer-card reference rows:**
- **kotlin:** Empty · `text.isEmpty()` · returns `Boolean` · example `"".isEmpty()`
- **java:** Empty · `text.isEmpty()` · returns `boolean` · example `"".isEmpty()`
- **kotlin:** Empty or whitespace · `text.isBlank()` · returns `Boolean` · example `"  ".isBlank()`
- **java:** Empty or whitespace · `text.isBlank()` · returns `boolean` · example `"  ".isBlank()`

### 38. Java · Check whether a string is empty or blank

- **ID:** `syntax:strings:string-empty-blank:java:02`
- **Type:** chooseTool
- **Difficulty:** easy
- **Trap round:** No

**Question:** Java: check whether text has zero characters.

**Options:**
- **a · correct answer** `text.isEmpty()` — role: `correct`; valid in: java, kotlin. isEmpty tests whether the String length is zero.
- **b** `text.isBlank()` — role: `semanticTrap`; valid in: none. isBlank also returns true for whitespace-only text.
- **c** `text.length() < 0` — role: `wrongReceiver`; valid in: none. String length cannot be negative.
- **d** `text.empty()` — role: `nearMiss`; valid in: none. Java String exposes isEmpty(), not empty().

**Remember:** Use isEmpty for zero characters; use isBlank for empty-or-whitespace.

**Answer-card reference rows:**
- **kotlin:** Empty · `text.isEmpty()` · returns `Boolean` · example `"".isEmpty()`
- **java:** Empty · `text.isEmpty()` · returns `boolean` · example `"".isEmpty()`
- **kotlin:** Empty or whitespace · `text.isBlank()` · returns `Boolean` · example `"  ".isBlank()`
- **java:** Empty or whitespace · `text.isBlank()` · returns `boolean` · example `"  ".isBlank()`

### 39. Kotlin · Check whether a string is empty or blank

- **ID:** `syntax:strings:string-empty-blank:kotlin:03`
- **Type:** translate
- **Difficulty:** medium
- **Trap round:** No

**Question:** Translate Java 11+ `text.isBlank()` into Kotlin.

**java snippet:**

```java
boolean blank = text.isBlank();
```

**Options:**
- **a · correct answer** `text.isBlank()` — role: `correct`; valid in: kotlin, java. Kotlin and Java share this empty-or-whitespace check.
- **b** `text.isEmpty()` — role: `semanticTrap`; valid in: none. Whitespace-only text is not empty, though it is blank.
- **c** `text.strip().isEmpty()` — role: `otherLanguageTwin`; valid in: java. Java 11+ can approximate this check with strip().
- **d** `text.isWhitespace()` — role: `nearMiss`; valid in: none. String has no isWhitespace method.

**Remember:** isBlank() is shared syntax and tests whitespace-only values.

**Answer-card reference rows:**
- **kotlin:** Empty · `text.isEmpty()` · returns `Boolean` · example `"".isEmpty()`
- **java:** Empty · `text.isEmpty()` · returns `boolean` · example `"".isEmpty()`
- **kotlin:** Empty or whitespace · `text.isBlank()` · returns `Boolean` · example `"  ".isBlank()`
- **java:** Empty or whitespace · `text.isBlank()` · returns `boolean` · example `"  ".isBlank()`

### 40. Java · Check whether a string is empty or blank

- **ID:** `syntax:strings:string-empty-blank:java:04`
- **Type:** translate
- **Difficulty:** medium
- **Trap round:** No

**Question:** Translate Kotlin `text.isEmpty()` to Java String syntax.

**kotlin snippet:**

```kotlin
val empty = text.isEmpty()
```

**Options:**
- **a · correct answer** `text.isEmpty()` — role: `correct`; valid in: java, kotlin. Java String uses the same isEmpty() method.
- **b** `text.isBlank()` — role: `semanticTrap`; valid in: none. This also accepts whitespace-only strings.
- **c** `text.trim().isEmpty()` — role: `semanticTrap`; valid in: none. Trimming first changes the question from empty to blank.
- **d** `text.length() == null` — role: `nearMiss`; valid in: none. length returns an int and cannot be null.

**Remember:** isEmpty() has the same spelling in Java and Kotlin.

**Answer-card reference rows:**
- **kotlin:** Empty · `text.isEmpty()` · returns `Boolean` · example `"".isEmpty()`
- **java:** Empty · `text.isEmpty()` · returns `boolean` · example `"".isEmpty()`
- **kotlin:** Empty or whitespace · `text.isBlank()` · returns `Boolean` · example `"  ".isBlank()`
- **java:** Empty or whitespace · `text.isBlank()` · returns `boolean` · example `"  ".isBlank()`

### 41. Kotlin · Reverse a string

- **ID:** `syntax:strings:string-reverse:kotlin:01`
- **Type:** predict
- **Difficulty:** easy
- **Trap round:** No

**Question:** What does Kotlin reversed() return for "hello"?

**kotlin snippet:**

```kotlin
println("hello".reversed())
```

**Options:**
- **a · correct answer** "olleh" — role: `correct`; valid in: not applicable. reversed returns the characters in reverse order.
- **b** "hello" — role: `semanticTrap`; valid in: not applicable. The function returns a new reversed String.
- **c** Compile error: use StringBuilder — role: `otherLanguageTwin`; valid in: not applicable. Kotlin String has a reversed() extension.
- **d** The original String is mutated — role: `nearMiss`; valid in: not applicable. Strings are immutable; reversed returns a new String.

**Remember:** Kotlin uses text.reversed(); Java commonly uses StringBuilder.

**Answer-card reference rows:**
- **kotlin:** Return reversed text · `text.reversed()` · returns `String` · example `"hello".reversed()`
- **java:** Return reversed text · `StringBuilder(text).reverse()` · returns `String` · example `new StringBuilder("hello").reverse().toString()`

### 42. Java · Reverse a string

- **ID:** `syntax:strings:string-reverse:java:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Java: create reversed text from String text.

**Options:**
- **a · correct answer** `new StringBuilder(text).reverse().toString()` — role: `correct`; valid in: java. StringBuilder reverses its characters and toString returns text.
- **b** `text.reversed()` — role: `otherLanguageTwin`; valid in: kotlin. Kotlin provides the reversed() String extension.
- **c** `text.reverse()` — role: `nearMiss`; valid in: none. Java String does not define reverse().
- **d** `new StringBuilder(text).toString()` — role: `semanticTrap`; valid in: none. This converts back without reversing.

**Remember:** Java String reversal uses StringBuilder.reverse().toString().

**Answer-card reference rows:**
- **kotlin:** Return reversed text · `text.reversed()` · returns `String` · example `"hello".reversed()`
- **java:** Return reversed text · `StringBuilder(text).reverse()` · returns `String` · example `new StringBuilder("hello").reverse().toString()`

### 43. Kotlin · Reverse a string

- **ID:** `syntax:strings:string-reverse:kotlin:03`
- **Type:** translate
- **Difficulty:** medium
- **Trap round:** No

**Question:** Translate Java StringBuilder reversal into Kotlin.

**java snippet:**

```java
new StringBuilder(text).reverse().toString()
```

**Options:**
- **a · correct answer** `text.reversed()` — role: `correct`; valid in: kotlin. Kotlin returns a reversed String with this extension.
- **b** `text.reverse()` — role: `nearMiss`; valid in: none. Kotlin String uses reversed(), not reverse().
- **c** `new StringBuilder(text).reverse().toString()` — role: `otherLanguageTwin`; valid in: java. This is the Java implementation.
- **d** `text.reversedArray()` — role: `semanticTrap`; valid in: none. That would not return the requested String.

**Remember:** Use reversed() on Kotlin String; no builder is needed.

**Answer-card reference rows:**
- **kotlin:** Return reversed text · `text.reversed()` · returns `String` · example `"hello".reversed()`
- **java:** Return reversed text · `StringBuilder(text).reverse()` · returns `String` · example `new StringBuilder("hello").reverse().toString()`

### 44. Java · Reverse a string

- **ID:** `syntax:strings:string-reverse:java:04`
- **Type:** translate
- **Difficulty:** medium
- **Trap round:** No

**Question:** Translate Kotlin `text.reversed()` into Java.

**kotlin snippet:**

```kotlin
val reversed = text.reversed()
```

**Options:**
- **a · correct answer** `new StringBuilder(text).reverse().toString()` — role: `correct`; valid in: java. Java StringBuilder provides the reverse operation.
- **b** `new StringBuilder(text).toString()` — role: `semanticTrap`; valid in: none. This returns the original text without reversing.
- **c** `text.reversed()` — role: `otherLanguageTwin`; valid in: kotlin. This is Kotlin String syntax.
- **d** `text.toReverse()` — role: `nearMiss`; valid in: none. Java String has no toReverse method.

**Remember:** Wrap with StringBuilder, reverse, then convert back to String.

**Answer-card reference rows:**
- **kotlin:** Return reversed text · `text.reversed()` · returns `String` · example `"hello".reversed()`
- **java:** Return reversed text · `StringBuilder(text).reverse()` · returns `String` · example `new StringBuilder("hello").reverse().toString()`

### 45. Kotlin · Join strings together

- **ID:** `syntax:strings:string-concatenate:kotlin:01`
- **Type:** chooseTool
- **Difficulty:** easy
- **Trap round:** No

**Question:** Kotlin: interpolate firstName and lastName with a space.

**Options:**
- **a · correct answer** `"$firstName $lastName"` — role: `correct`; valid in: kotlin. Kotlin string templates use $ before each variable.
- **b** `firstName + " " + lastName` — role: `otherLanguageTwin`; valid in: none. Concatenation works, but the stem specifically asks for a template.
- **c** `"firstName lastName"` — role: `semanticTrap`; valid in: none. Without $ the variable names are literal text.
- **d** `"${firstName lastName}"` — role: `nearMiss`; valid in: none. A template expression needs a valid expression between braces.

**Remember:** Kotlin templates use `$name`; braces allow longer expressions.

**Answer-card reference rows:**
- **kotlin:** Interpolate values · `"$first $second"` · returns `String` · example `"$firstName $lastName"`
- **java:** Concatenate · `first + second` · returns `String` · example `firstName + " " + lastName`
- **kotlin:** Concatenate · `first + second` · returns `String` · example `"Hello, " + name`
- **java:** Join with delimiter · `String.join(delimiter, values)` · returns `String` · example `String.join(", ", names)`

### 46. Java · Join strings together

- **ID:** `syntax:strings:string-concatenate:java:02`
- **Type:** chooseTool
- **Difficulty:** medium
- **Trap round:** No

**Question:** Java: join String values names with comma-space between them.

**Options:**
- **a · correct answer** `String.join(", ", names)` — role: `correct`; valid in: java. The delimiter is the first argument to String.join.
- **b** `"${names}"` — role: `otherLanguageTwin`; valid in: kotlin. Kotlin templates use dollar-brace syntax.
- **c** `String.join(names, ", ")` — role: `semanticTrap`; valid in: none. The Java API expects delimiter before the values.
- **d** `names.join(", ")` — role: `nearMiss`; valid in: none. Java List has no join method.

**Remember:** Java String.join takes delimiter first and values second.

**Answer-card reference rows:**
- **kotlin:** Interpolate values · `"$first $second"` · returns `String` · example `"$firstName $lastName"`
- **java:** Concatenate · `first + second` · returns `String` · example `firstName + " " + lastName`
- **kotlin:** Concatenate · `first + second` · returns `String` · example `"Hello, " + name`
- **java:** Join with delimiter · `String.join(delimiter, values)` · returns `String` · example `String.join(", ", names)`

### 47. Kotlin · Join strings together

- **ID:** `syntax:strings:string-concatenate:kotlin:03`
- **Type:** translate
- **Difficulty:** medium
- **Trap round:** No

**Question:** Translate Java firstName + " " + lastName into Kotlin interpolation.

**java snippet:**

```java
String fullName = firstName + " " + lastName;
```

**Options:**
- **a · correct answer** `"$firstName $lastName"` — role: `correct`; valid in: kotlin. Kotlin templates insert both values around a literal space.
- **b** `"firstName lastName"` — role: `semanticTrap`; valid in: none. This is literal text and does not interpolate variables.
- **c** `firstName + " " + lastName` — role: `otherLanguageTwin`; valid in: none. This concatenation works but is not the requested interpolation.
- **d** `String.join(" ", firstName, lastName)` — role: `nearMiss`; valid in: none. Kotlin String has no static String.join method.

**Remember:** Use `$variable` inside Kotlin quotes to interpolate its value.

**Answer-card reference rows:**
- **kotlin:** Interpolate values · `"$first $second"` · returns `String` · example `"$firstName $lastName"`
- **java:** Concatenate · `first + second` · returns `String` · example `firstName + " " + lastName`
- **kotlin:** Concatenate · `first + second` · returns `String` · example `"Hello, " + name`
- **java:** Join with delimiter · `String.join(delimiter, values)` · returns `String` · example `String.join(", ", names)`

### 48. Java · Join strings together

- **ID:** `syntax:strings:string-concatenate:java:04`
- **Type:** translate
- **Difficulty:** medium
- **Trap round:** No

**Question:** Translate Kotlin interpolation `"$first $second"` into the most idiomatic Java concatenation.

**kotlin snippet:**

```kotlin
val label = "$first $second"
```

**Options:**
- **a · correct answer** `first + " " + second` — role: `correct`; valid in: java. Java concatenates the values with a literal space.
- **b** `first + second` — role: `semanticTrap`; valid in: none. This omits the requested separating space.
- **c** `"$first $second"` — role: `otherLanguageTwin`; valid in: kotlin. Dollar interpolation is Kotlin syntax.
- **d** `first.concat(" ").concat(second)` — role: `nearMiss`; valid in: java. This works but is not the reference concatenation form.

**Remember:** Kotlin interpolation maps to Java `+` with explicit separators.

**Answer-card reference rows:**
- **kotlin:** Interpolate values · `"$first $second"` · returns `String` · example `"$firstName $lastName"`
- **java:** Concatenate · `first + second` · returns `String` · example `firstName + " " + lastName`
- **kotlin:** Concatenate · `first + second` · returns `String` · example `"Hello, " + name`
- **java:** Join with delimiter · `String.join(delimiter, values)` · returns `String` · example `String.join(", ", names)`


## Android topics

### 1. Activity with ViewBinding

- **ID:** `android-syntax:activity-view-binding`
- **Topic:** Activity and navigation

**Question:** Activity with ViewBinding: Which sequence initializes ViewBinding and attaches its root in onCreate?

**Options:**
- **a · correct answer** Inflate with layoutInflater, then setContentView(binding.root).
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

**Key parts:** AppCompatActivity · ActivityMainBinding · onCreate · layoutInflater · setContentView

**Remember:** Inflate the binding in onCreate, then set its root as the content view.

### 2. Intent with extras

- **ID:** `android-syntax:activity-intent-extras`
- **Topic:** Activity and navigation

**Question:** Intent with extras: Which order passes item_id before opening DetailActivity?

**Options:**
- **a · correct answer** Add the extra, start the Activity, then read it with getStringExtra.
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

**Key parts:** Intent(this, DetailActivity::class.java) · putExtra · startActivity · getStringExtra

**Remember:** Put extras on the Intent before starting the destination Activity.

### 3. RecyclerView adapter

- **ID:** `android-syntax:recycler-view-adapter`
- **Topic:** Views and lists

**Question:** RecyclerView adapter: Which set of adapter methods and setup displays names in a RecyclerView?

**Options:**
- **a · correct answer** Create and bind holders, return names.size, set layoutManager and adapter.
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

**Key parts:** RecyclerView.Adapter · onCreateViewHolder · onBindViewHolder · getItemCount · layoutManager · recyclerView.adapter

**Remember:** Create holder, bind data by position, report count, then set layout manager and adapter.

### 4. ViewModel with StateFlow

- **ID:** `android-syntax:view-model-state-flow`
- **Topic:** Architecture and async

**Question:** ViewModel with StateFlow: Which pattern exposes read-only state and updates it in a ViewModel coroutine?

**Options:**
- **a · correct answer** Keep MutableStateFlow private, expose StateFlow, update in viewModelScope.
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

**Key parts:** ViewModel · MutableStateFlow · StateFlow · asStateFlow · viewModelScope.launch · _names.update

**Remember:** Keep the mutable flow private and expose a read-only StateFlow.

### 5. Fragment transaction

- **ID:** `android-syntax:fragment-transaction`
- **Topic:** Architecture and async

**Question:** Fragment transaction: Which Fragment KTX transaction replaces the container and adds it to the back stack?

**Options:**
- **a · correct answer** commit { replace(...); setReorderingAllowed(true); addToBackStack(null) }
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

**Key parts:** supportFragmentManager.commit · replace<DetailFragment> · setReorderingAllowed · addToBackStack

**Remember:** A transaction groups the replacement and optional back-stack behavior into one commit.

### 6. Retrofit service

- **ID:** `android-syntax:retrofit-interface`
- **Topic:** Data and networking

**Question:** Retrofit service: Which Retrofit declaration maps GET /users/{id} to a suspending function?

**Options:**
- **a · correct answer** @GET path plus suspend fun and @Path("id") on the parameter.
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

**Key parts:** interface UserService · @GET · @Path · suspend fun getUser

**Remember:** Put the endpoint on the function and bind each path placeholder with @Path.

### 7. Room entity and DAO

- **ID:** `android-syntax:room-entity-dao`
- **Topic:** Data and networking

**Question:** Room entity and DAO: Which annotation pairing marks a Room table and its data-access interface?

**Options:**
- **a · correct answer** @Entity on Note and @Dao on NoteDao.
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

**Key parts:** @Entity · @PrimaryKey · @Dao · @Query · Flow<List<Note>> · @Insert

**Remember:** Room separates the table model (@Entity) from database operations (@Dao).

### 8. Preferences DataStore

- **ID:** `android-syntax:data-store`
- **Topic:** Data and networking

**Question:** Preferences DataStore: Which DataStore call persists an updated Boolean preference?

**Options:**
- **a · correct answer** dataStore.edit { preferences[key] = value }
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

**Key parts:** preferencesDataStore · booleanPreferencesKey · data.map · darkModeKey · dataStore.edit

**Remember:** DataStore exposes preferences as a Flow and writes changes through edit.

### 9. Compose state and Button

- **ID:** `android-syntax:compose-button-state`
- **Topic:** Jetpack Compose

**Question:** Compose state and Button: Which Compose pattern preserves a counter across recompositions and updates it on click?

**Options:**
- **a · correct answer** remember { mutableIntStateOf(0) } and increment inside Button.onClick.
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

**Key parts:** @Composable · remember · mutableIntStateOf · Text( · Button(onClick

**Remember:** Remember UI state, then update it in the event callback.

### 10. Compose LazyColumn

- **ID:** `android-syntax:compose-lazy-column`
- **Topic:** Jetpack Compose

**Question:** Compose LazyColumn: Which LazyColumn builder renders each name as a Text item?

**Options:**
- **a · correct answer** LazyColumn { items(names) { name -> Text(text = name) } }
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

**Key parts:** LazyColumn · items(names) · Text(text = name)

**Remember:** LazyColumn composes visible items on demand; use items(list) for a collection.

### 11. Compose permission request

- **ID:** `android-syntax:permission-request`
- **Topic:** Platform services

**Question:** Compose permission request: Which Compose API requests CAMERA permission from a button click?

**Options:**
- **a · correct answer** Register RequestPermission with rememberLauncherForActivityResult; launch on click.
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

**Key parts:** rememberLauncherForActivityResult · RequestPermission() · isGranted · permissionLauncher.launch

**Remember:** Register the launcher once in composition and call launch from a user action.

### 12. WorkManager request

- **ID:** `android-syntax:work-manager`
- **Topic:** Platform services

**Question:** WorkManager request: Which sequence enqueues a one-time worker that requires network connectivity?

**Options:**
- **a · correct answer** Set CONNECTED constraint, build the request, then enqueue it.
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

**Key parts:** OneTimeWorkRequestBuilder<SyncWorker> · Constraints.Builder · NetworkType.CONNECTED · WorkManager.getInstance · .enqueue(request)

**Remember:** Build the constrained request first, then enqueue it with WorkManager.
