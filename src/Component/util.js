export default function Range(start, end) {
    let output = [];
    if (typeof end === 'undefined') {
        end = start;
        start = 0;
    }
    for (let i = 0; i < end; i++) {
        output.push(i);
    }
    return output;
}