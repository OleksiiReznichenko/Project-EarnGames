<script setup lang="ts">
import SelectGraph from '@/components/Reusable/Governance/SelectGraph.vue';
import { Chart } from 'chart.js';
import { destroyCharts, registerCharts } from '@/services/charts';
import { computed, onMounted, onUnmounted, ref, watch } from 'vue';
import { useDemoStore } from '@/stores/demo';
import type { Period } from '@/components/Reusable/Governance/SelectGraph.vue';

const DAY = 24 * 60 * 60 * 1000;
const PERIODS: Record<Period, number> = {
    'Last 7 days': 7,
    'Last 30 days': 30,
    'Last 90 days': 90,
    'Last year': 365,
    'All time': Number.MAX_SAFE_INTEGER,
};

const demoStore = useDemoStore();
const period = ref<Period>('All time');

// BALANCE AFTER EVERY TRANSACTION, IN DOLLARS
const history = computed(() => {
    const sorted = [...demoStore.transactions].sort((a, b) => a.date - b.date);
    let balance = 0;
    const points = sorted.map(item => {
        balance += item.amount;
        return { date: item.date, value: balance / 100 };
    });
    const from = Date.now() - PERIODS[period.value] * DAY;
    const visible = points.filter(item => item.date >= from);
    return visible.length ? visible : points.slice(-1);
});

const labels = computed(() => history.value.map(item => new Date(item.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })));
const values = computed(() => history.value.map(item => item.value));

watch([labels, values], () => {
    const chart = myChart.value ? Chart.getChart(myChart.value) : undefined;
    if (!chart || !chart.data.datasets[0]) return;
    chart.data.labels = labels.value;
    chart.data.datasets[0].data = values.value;
    chart.update();
});

// CANVASES OF THE CHARTS
const myChart = ref<HTMLCanvasElement | null>(null);

onUnmounted(() => destroyCharts(myChart.value));

onMounted(() => {
    registerCharts();
    const ctx = myChart.value;
    if (!ctx) return;
    
    const ctxCopy: any = ctx.getContext('2d');
    


    const gradientThird = ctxCopy.createLinearGradient(0, 0, 0, 3000);
    gradientThird.addColorStop(0, 'rgba(215, 80, 72, 0.01)');
    gradientThird.addColorStop(1, 'rgba(215, 80, 72, 0.9674)');
    if(ctx) {
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels.value,
                datasets: [
                    {
                        borderColor: 'rgba(214, 65, 55, 1)',
                        data: values.value,
                        pointBorderColor: '#D7A4FF',
                        pointBackgroundColor: 'black',
                        fill: true,
                        backgroundColor: gradientThird,
                        pointBorderWidth: 0,
                        hoverBorderWidth: 3,
                        tension: 0.3
                    },
                ],
            },
            
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    mode: 'nearest',
                    intersect: false
                },
                elements: {
                    point: {
                        radius: 0,
                        hoverRadius: 4.5,

                    }
                },
                hover: {
                    intersect: true,
                    // point
                },
                scales: {
                    y: {
                        min: 0,
                        ticks: {
                            maxTicksLimit: 7,
                        },
                        border: {
                            display: true,
                            color: 'rgba(212, 157, 255, 0.6)',
                            width: 1
                        }
                    },
                    x: {
                        border: {
                            display: true,
                            color: 'rgba(212, 157, 255, 0.6)',
                            width: 1
                        }
                    },
                },
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        callbacks: {
                            title: (tooltip: any) => {
                                return '$ ' + Number(tooltip[0].raw).toFixed(2);
                            },
                            label: () => {
                                return 'Demo balance'
                            },
                        },
                        caretPadding: 7,
                        yAlign: 'bottom',
                        displayColors: false,
                        padding: {
                            top: 1,
                            bottom: 3,
                            left: 21,
                            right: 21
                        },
                        backgroundColor: 'rgba(214, 65, 55, 1)',
                        titleColor: 'white',
                        titleFont: {
                            family: 'Qanelas',
                            lineHeight: '140%',
                            size: 20,
                            weight: 500
                        },
                        titleAlign: 'center',
                        titleMarginBottom: -5,
                        bodyFont: {
                            family: 'Qanelas',
                            size: 12,
                            weight: 400,
                            lineHeight: '140%'  
                        },
                        bodyAlign: 'center'
                    },
                },
            },
            plugins: [{
                id: 'CustomPlugin',
                beforeDraw: chart => {
                    let _chart: any = chart;
                    if(_chart.tooltip?.getActiveElements().length) {
                        const ctx = _chart.ctx;
                        const activePoint = _chart.tooltip.getActiveElements()[0];

                        ctx.save();
                        ctx.setLineDash([5]);
                        ctx.beginPath();
                        ctx.moveTo(activePoint.element.x, _chart.chartArea.bottom);
                        ctx.lineTo(activePoint.element.x, activePoint.element.y);
                        ctx.lineWidth = 2;
                        ctx.lineDashOffset = 40
                        ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
                        ctx.stroke();
                        ctx.restore();
                    }
                }
            }]
        })
    }
})
</script>

<template>
   <div class="upload-chart">
    <div class="header">
            <h2 class="title">Demo balance history</h2>
            <div class="graph-select">
                <SelectGraph :name="period" @select="value => period = value"/>
            </div>
    </div>
    <div class="chartWrapper">
        <div class="chartAreaWrapper">
            <canvas ref="myChart" ></canvas>
        </div>
    </div>
   </div>
</template>

<style lang="scss" scoped> 
.upload-chart {
    background: rgba(217, 217, 217, 0.1);
    padding: 3.86rem 3.96rem 3.16rem 3.08rem;
    border-radius: 10px;
    width: 100%;
    .header {
        display: flex;
        flex-flow: row;
        justify-content: space-between;
        align-items: center;

        @media (max-width: 850px) {
            flex-flow: column;
            align-items: flex-start;
            gap: 2.11rem;
        }
    }
    .title {
        font-weight: 700;
        font-size: 3.08rem;
        line-height: 3.85rem;

        @media (max-width: 850px) {
            font-size: 3.38rem;
            line-height: 4.22rem;
        }
        
        @media only screen and (max-width: 850px) {
            font-size: 23px !important;
        }
    }
    .graph-select {
        @media (max-width: 850px) {
            padding: 0 3.1rem 0 0;
            width: 100%;
        }
    }
    .left {
        display: flex;
        flex-flow: row;
        align-items: center;
        gap: 1.31rem;

        @media (max-width: 850px) {
            gap: 0.84rem;
        }
    }
    .square {
        min-height: 1.71rem;
        min-width: 1.71rem;
        max-height: 1.71rem;
        max-width: 1.71rem;
        background-color: var(--color-purple-dark);

        @media (max-width: 850px) {
            min-height: 2.81rem;
            min-width: 2.81rem;
            max-height: 2.81rem;
            max-width: 2.81rem;
        }
    }
    .square-yellow {
        background-color: var(--color-yellow);
    }
    .key {
        font-weight: 500;
        font-size: 1.71rem;
        line-height: 2rem;

        @media (max-width: 850px) {
            font-size: 2.25rem;
            line-height: 0.84rem;
        }
    }
    .value {
        font-weight: 300;
        font-size: 1.71rem;
        line-height: 2rem;

        @media (max-width: 850px) {
            font-size: 2.25rem;
            line-height: 0.84rem;
        }
    }
    .chartWrapper {
        margin-top: 4rem;
        position: relative;
        width: 100%;
        height: 45rem;
        @media (max-width: 850px) {
            margin-top: 4.93rem;
        }
    }

    .chartWrapper > canvas {
        position: absolute;
        left: 0;
        top: 0;
        pointer-events:none;
        height: 100%;
    }

    .chartAreaWrapper {
        height: 100%;
    }
}
</style>