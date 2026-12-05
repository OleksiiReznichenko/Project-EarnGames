<script setup lang="ts">
import { Chart } from 'chart.js';
import { destroyCharts, registerCharts } from '@/services/charts';
import { computed, onMounted, ref, onUnmounted, watch, type PropType } from 'vue';
import type { StudioOption } from '@/data/studio';

// CANVASES OF THE CHARTS
const myChart = ref<HTMLCanvasElement | null>(null);

onUnmounted(() => destroyCharts(myChart.value));

const props = defineProps({
    isOptions: {
        type: Boolean,
        default: true,
    },
    options: {
        type: Array as PropType<StudioOption[]>,
        required: true,
    },
    labels: {
        type: Array as PropType<string[]>,
        required: true,
    }
})

// CHOSEN OPTION OF THE CHART
const activeId = ref(0);
const activeOption = computed(() => props.options.find(item => item.id === activeId.value) ?? props.options[0]);

// DRAW THE NEW DATA WITHOUT CREATING A NEW CHART
watch([activeOption, () => props.labels], () => {
    const chart = myChart.value ? Chart.getChart(myChart.value) : undefined;
    if (!chart || !chart.data.datasets[0]) return;
    chart.data.labels = ['', ...props.labels];
    chart.data.datasets[0].data = [0, ...(activeOption.value?.data ?? [])];
    chart.update();
});


const setActiveOption = (option: number) => {
    activeId.value = option;
}

onMounted(() => {
    registerCharts();
    const ctx = myChart.value;
    if (!ctx) return;
    
    if(ctx) {
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['', ...props.labels],
                datasets: [
                    {

                        borderColor: '#B14DFF',
                        data: [0, ...(activeOption.value?.data ?? [])],
                        pointBorderColor: '#D7A4FF',
                        pointBackgroundColor: 'black',
                        pointBorderWidth: 0,
                        hoverBorderWidth: 3,
                        
                    }
                ],
            },
            
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    mode: 'index',
                    intersect: true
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
                            maxTicksLimit: 5,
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
                                return '+' + tooltip[0].raw;
                            },
                            label: () => {
                                return activeOption.value?.label ?? '';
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
                        backgroundColor: '#B14DFF',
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
                    const activePoint = chart.tooltip?.getActiveElements()[0];
                    if(activePoint) {
                        const ctx = chart.ctx;

                        ctx.save();
                        ctx.setLineDash([5]);
                        ctx.beginPath();
                        ctx.moveTo(activePoint.element.x, chart.chartArea.bottom);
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
    <div class="creative-studio-chart">
        <div v-if="isOptions" class="options" role="tablist">
            <button 
                type="button"
                role="tab"
                class="option" 
                v-for="item in options" 
                :key="item.id"
                :aria-selected="item.id === activeId"
                :class="[{'option--active': item.id === activeId}, {'option-last': item.id===0}]"
                @click="setActiveOption(item.id)">
                <div class="first">
                    <h2 class="title">{{item.title}}</h2>
                    <span class="value">{{item.value}}</span>
                </div>
                <span class="stats" v-if="item.stats">{{item.stats}}</span>
            </button>
        </div>
        <div class="chart" :class="{'chart--full-radius': !isOptions}">
            <canvas ref="myChart" role="img" :aria-label="`Chart: ${activeOption?.title ?? ''}`"></canvas>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.creative-studio-chart {
    .options {
        display: flex;
        flex-flow: row;
        justify-content: space-between;
        gap: 2.57rem;
        @media (max-width: 850px) {
            flex-flow: column-reverse;
            gap: 1.41rem;
        }
    }
    .option {
        background: rgba(217, 217, 217, 0.05);
        padding: 1.71rem 1.71rem 1.11rem;
        width: 34rem;

        display: flex;
        flex-flow: column;
        align-items: center;
        transition: all 0.3s;
        justify-content: center;
        @media (max-width: 1300px) {
            width: 24rem;
        }
        @media (max-width: 850px) {
            background: rgba(217, 217, 217, 0.1);
            flex-flow: row;
            gap: 2.81rem;
            align-items: flex-start;
            justify-content: space-between;
            padding: 1.26rem 3.24rem 0.56rem 2.11rem;
            border-radius: 5px;
            width: 80%;
        }
    }
    .option--active {
        background: rgba(217, 217, 217, 0.1);
    }
    .option-last {
        @media (max-width: 850px) {
            border-radius: 5px 5px 0px 0px;  
        }
    }
    .first {
        display: flex;
        flex-flow: column;
        align-items: center;
        @media (max-width: 850px) {
            align-items: flex-start;
            min-width: 30%;
        }
    }
    .title {
        font-weight: 500;
        font-size: 1.54rem;
        line-height: 140%;
        opacity: 0.5;
        @media (max-width: 850px) {
            font-size: 2rem;
            white-space: nowrap;
        }

    }
    .value {
        font-weight: 500;
        font-size: 3.42rem;
        line-height: 140%;
        @media (max-width: 850px) {
            font-size: 2.53rem;
            white-space: nowrap;
        }
    }
    .stats {
        font-weight: 400;
        font-size: 1.54rem;
        line-height: 140%;
        opacity: 0.5;

        @media (max-width: 850px) {
            font-size: 2rem;
            text-align: left;
        }
    }
    .chart {
        background: rgba(217, 217, 217, 0.1);
        border-radius: 0px 0px 5px 5px;
        padding: 6rem 2rem 4.88rem;
        height: 34rem;
        @media (max-width: 850px) {
            height: 45rem;
            overflow-x: scroll;
            aspect-ratio: 12/4;
        }
        canvas {
            width: 100% !important;
            @media (max-width: 850px) {
                width: none !important;
            }
        }
    }
    .chart--full-radius {
        border-radius: 5px;
    }
}
</style>