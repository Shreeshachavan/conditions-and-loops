function generatePyramid(rows) {

    for (let i = 1; i <= rows; i++) {
        let line = "";

        // Increasing numbers
        for (let num = 1; num <= i; num++) {
            line += num;
        }

        // Decreasing numbers
        for (let num = i - 1; num >= 1; num--) {
            line += num;
        }

        console.log(line);
    }
}

generatePyramid(5);