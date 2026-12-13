function replaceDigits(s: string): string {
    const arr = s.split("");
    for (let i = 1; i < arr.length; i += 2) {
        arr[i] = String.fromCharCode(
            arr[i - 1].charCodeAt(0) + (arr[i].charCodeAt(0) - 48),
        );
    }
    return arr.join("");
}
