const optimizeTasks = (vehicles, maxHours) => {
    const n = vehicles.length;

    const dp = Array.from({ length: n + 1 }, () =>
        Array(maxHours + 1).fill(0)
    );

    // Build DP table
    for (let i = 1; i <= n; i++) {
        const { Duration, Impact } = vehicles[i - 1];

        for (let w = 0; w <= maxHours; w++) {
            if (Duration <= w) {
                dp[i][w] = Math.max(
                    dp[i - 1][w],
                    Impact + dp[i - 1][w - Duration]
                );
            } else {
                dp[i][w] = dp[i - 1][w];
            }
        }
    }

    // Backtrack to find selected tasks
    let w = maxHours;
    const selectedTasks = [];
    let totalDuration = 0;

    for (let i = n; i > 0; i--) {
        if (dp[i][w] !== dp[i - 1][w]) {
            const task = vehicles[i - 1];
            selectedTasks.push(task.TaskID);
            totalDuration += task.Duration;
            w -= task.Duration;
        }
    }

    return {
        selectedTasks: selectedTasks.reverse(),
        totalImpact: dp[n][maxHours],
        totalDuration
    };
};

module.exports = optimizeTasks;