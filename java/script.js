function genera() {
    let n = parseInt(document.getElementById("n").value);
    let fib = [];

    if (n >= 1) fib[0] = 0;
    if (n >= 2) fib[1] = 1;

    for (let i = 2; i < n; i++) {
        fib[i] = fib[i - 1] + fib[i - 2];
    }
    
    document.getElementById("output").innerHTML = fib.join(",");

}
