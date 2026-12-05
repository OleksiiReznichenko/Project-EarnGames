import { Chart, Colors, registerables } from 'chart.js';

let isRegistered = false;

// SHARED CHART SETTINGS, APPLIED ONCE
export const registerCharts = (): void => {
    if (isRegistered) return;

    Chart.register(Colors, ...registerables);
    Chart.defaults.color = 'white';
    Chart.defaults.font.family = 'Qanelas';
    Chart.defaults.font.weight = 600;
    Chart.defaults.font.size = 16;
    isRegistered = true;
};

// REMOVE CHARTS WHEN THEIR COMPONENT IS CLOSED
export const destroyCharts = (...canvases: (HTMLCanvasElement | null)[]): void => {
    canvases.forEach(canvas => {
        if (canvas) Chart.getChart(canvas)?.destroy();
    });
};
