<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useGuildList } from '@/stores/guildList';

// ALL GUILDS DATA
const guildList = useGuildList();

// GET GUILD NAME FROM INPUT
const guildName = ref('');

// CHECK THE STEP BEFORE GOING FURTHER
const error = ref('');
const router = useRouter();

const goNext = (): void => {
    const message = guildList.getJoinError(1);
    if (message) {
        error.value = message;
        return;
    }
    router.push({ name: 'SecondJoin' });
};

// CHOOSE GUILD HANDLER
const handleChooseGuild = (id: string): void => {
    guildList.setIsChoosen(id);
    error.value = '';
}

// CHANGE NUMBER FORMAT (FROM 10000 TO 10 000 ETC)
function changeNumberFormat(number: number): string {
    return String(number).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}
</script>

<template>
    <div class="join">
        <div class="join__header">
            <h2 class="join__header__title join-title">Let's start with the guild</h2>
            <span class="join__header__text join-text">Please choose the guild you want to join</span>
        </div>
        <div class="join__search">
            <label for="guild-search" class="join__search__title join-sub-title">Search</label>
            <input id="guild-search" v-model="guildName" placeholder="Enter the guild name" type="text"
                class="join__search__input join-input">
        </div>
        <div class="join__guild-list">
            <span class="join__guild-list__title join-sub-title">Guild</span>
            <div class="join__guild-list__box" role="radiogroup" aria-label="Guild">
                <button
                    v-for="item in guildList.getGuildListByName(guildName)"
                    :key="item.id"
                    type="button"
                    role="radio"
                    :aria-checked="item.isChoosen"
                    class="join__guild-list__box__el"
                    :class="{ choosen: item.isChoosen }"
                    @click="handleChooseGuild(item.id)"
                >
                    <div class="join__guild-list__box__el__wrapper">
                        <div class="join__guild-list__box__el__info">
                            <span class="join__guild-list__box__el__info__title">Guild Name</span>
                            <span class="join__guild-list__box__el__info__text">{{ item.guildName }}</span>
                        </div>
                        <div class="join__guild-list__box__el__info">
                            <span class="join__guild-list__box__el__info__title">Victories</span>
                            <span class="join__guild-list__box__el__info__text">{{ changeNumberFormat(item.victories) }}</span>
                        </div>
                        <div class="join__guild-list__box__el__info">
                            <span class="join__guild-list__box__el__info__title">TVL</span>
                            <span class="join__guild-list__box__el__info__text">{{ changeNumberFormat(item.TVL) }}</span>
                        </div>
                        <div class="join__guild-list__box__el__info">
                            <span class="join__guild-list__box__el__info__title">{{ guildList.getMembership(item.id) ? 'Status' : 'Revenue' }}</span>
                            <span class="join__guild-list__box__el__info__text">{{ guildList.getMembership(item.id) ? 'Applied' : changeNumberFormat(item.revenue) }}</span>
                        </div>
                    </div>
                </button>
                <p v-if="!guildList.getGuildListByName(guildName).length" class="join-text">No guilds found</p>
            </div>
        </div>
        <p v-if="error" class="form-error" role="alert">{{ error }}</p>
        <div class="join__buttons">
            <button type="button" class="join__buttons__next next-button btn-purple" @click="goNext">Next</button>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.join {
    &__header {
        display: flex;
        flex-direction: column;
        margin-bottom: 4.3rem;
    }

    &__search {
        display: flex;
        flex-direction: column;
    }

    &__guild-list {
        margin-top: 3rem;
        display: flex;
        flex-direction: column;

        &__box {
            display: flex;
            flex-direction: column;
            gap: 1.71rem;
            width: calc(100% + 1.8rem);
            max-height: 25.1rem;
            overflow-y: scroll;
            padding-right: 1.71rem;

            &__el {
                width: 100%;
                text-align: left;
                background: linear-gradient(90.13deg, rgba(144, 55, 214, 0.1) -5.32%, rgba(255, 255, 255, 0) 111.89%);
                border-radius: 15px;
                border: 3px solid rgba(144, 55, 214, 0);

                cursor: pointer;

                
                &:hover {
                    border: 3px solid rgba(144, 55, 214, 0.3);
                }

                &.choosen {
                    border: 3px solid rgba(144, 55, 214, 1);
                }

                &__wrapper {
                    padding: 1.2rem 7.44rem 1.2rem 3rem;
                    display: grid;
                    grid-template-columns: auto repeat(3, 6rem);
                    gap: 6rem;

                    @media only screen and (max-width: 850px) {
                        padding: 2rem 2.2rem 2.5rem 2.2rem;
                        gap: 3rem;
                    }
                }

                &__info {
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    gap: 1rem;

                    &__title {
                        font-weight: 400;
                        font-size: 1.36rem;
                        line-height: 1.62rem;
                    }

                    &__text {
                        font-weight: 600;
                        font-size: 1.71rem;
                        line-height: 85%;
                    }
                }
            }
        }
    }

    &__buttons {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        margin-top: 2.56rem;
    }
}
</style>
