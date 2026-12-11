function canMakeSubsequence(s: string, t: string): boolean {
    if (s.length > t.length) {
        return false;
    }

    let a = -1;
    let b = -1;

    for (const ch of s) {
        while (b + 1 < t.length && t[b + 1] !== ch) {
            b++;
        }
        b = Math.min(a + 1, b + 1);

        while (a + 1 < t.length && t[a + 1] !== ch) {
            a++;
        }
        a++;

        if (b >= t.length) {
            return false;
        }
    }

    return true;
}
