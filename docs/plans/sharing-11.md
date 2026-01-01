# Task 11: URL Encoding/Decoding (Share Logic)

## Goal
Implement the logic to serialize a prediction into a URL and deserialize it back, ensuring no backend is needed.

## Steps
1.  **Compression Library**:
    - `npm install lz-string` (Standard for URL compression).
2.  **Serializer**:
    - Input: `Prediction` object (minimized: only match scores/winners, no metadata needed if reconstruction is deterministic, but simplistic approach: serialize ID + MatchMap).
    - Output: Base64 string.
3.  **Deserializer**:
    - Input: Base64 string.
    - Output: `Prediction` object.
    - Validation: Check for malformed data.
4.  **Hook**:
    - `useShareUrl(prediction)` -> returns `https://.../share#<token>`.

## Validation
- [ ] Unit Test: Serialize -> Deserialize = Original Object.
- [ ] test with full bracket filled. Check URL length.
