---
tags:
    - Example
---

# Tress of the Emerald Sea

A work from _Brandon Sanderson_ with multiple expressions and multiple physical copies.
It has a first edition from January, 2023.

| Description                     | Title                           | Contributors               | ISBN              |
| ------------------------------- | ------------------------------- | -------------------------- | ----------------- |
| White English Hardcover         | Tress of the Emerald Sea        | -                          | 978-1-3996-1337-8 |
| Green English Hardcover         | Tress of the Emerald Sea        | -                          | 978-1-250-89965-1 |
| Special Green English Hardcover | Tress of the Emerald Sea        | Illustrations: Howard Lyon | 978-1-938570-32-2 |
| Green German Hardcover          | Weit über der Smaragdgrünen See | Translation: Simon Weinert | 978-3-492-70668-1 |

## Domain Model

This is a mapping to preliminary domain model.

### Agents

```json
{
    "id": "1",
    "name": "Brandon Sanderson"
}
```

```json
{
    "id": "2",
    "name": "Simon Weinert"
}
```

```json
{
    "id": "3",
    "name": "Howart Lyon"
}
```

### Work

```json
{
    "id": "1",
    "title": "Tress of the Emerald Sea"
    "contributions": [
        {
            "type": "author",
            "agent": "1"
        },
    ]
}

```

### Expression

English first edition:

```json
{
    "id": "1",
    "ofWork": "1",
    "type": "edition",
    "date": "2023-01"
}
```

German Translation:

```json
{
    "id": "2",
    "ofWork": "1",
    "type": "translation",
    "language": "DE",
    "title": "Weit über der Smaragdgrünen See",
    "date": "2023-11-02",
    "contributions": [
        {
            "type": "translation",
            "agent": "2"
        }
    ]
}
```

### Editions

White English Hardcover:

```json
{
    "id": "1",
    "ofExpression": "1",
    "identifiers": [
        {
            "type": "isbn-13",
            "value": "978-1-3996-1337-8"
        }
    ],
    "physicalAttributes": "..."
}
```

Green English Hardcover:

```json
{
    "id": "2",
    "ofExpression": "1",
    "identifiers": [
        {
            "type": "isbn-13",
            "value": "978-1-250-89965-1"
        }
    ]
}
```

Special Green English Hardcover

```json
{
    "id": "3",
    "ofExpression": "1",
    "identifiers": [
        {
            "type": "isbn-13",
            "value": "978-1-938570-32-2"
        }
    ],
    "contributions": [
        {
            "type": "illustrations",
            "agent": "3"
        }
    ]
}
```

Green German Hardcover:

```json
{
    "id": "4",
    "ofExpression": "2",
    "identifiers": [
        {
            "type": "isbn-13",
            "value": "978-3-492-70668-1"
        }
    ],
    "publisher": "Piper"
}
```

### Library Items

The library has for example two _Green English Hardcovers_ and one _Green German Hardcover_:

```json
[
    {
        "edition": "2",
        "amount": 2
    }
    {
        "edition": "4",
    }
]
```
