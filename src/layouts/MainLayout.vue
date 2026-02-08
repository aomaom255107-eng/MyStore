<template>
    <ion-split-pane content-id="main-content">
        <!-- Side Menu -->
        <ion-menu content-id="main-content" type="overlay">
            <ion-content>
                <div class="menu-container">
                    <!-- Header -->
                    <div class="menu-header">
                        <div class="app-logo">
                            <ion-icon :icon="logoIonic" />
                        </div>
                        <ion-label class="app-title">My App</ion-label>
                    </div>

                    <!-- Menu Items -->
                    <ion-list class="menu-list">
                        <ion-menu-toggle
                            v-for="(page, i) in appPages"
                            :key="i"
                            auto-hide="false"
                        >
                            <ion-item
                                :router-link="page.url"
                                router-direction="root"
                                :class="{ 'menu-item-active': route.path === page.url }"
                                lines="none"
                                class="menu-item"
                            >
                                <ion-icon slot="start" :icon="page.icon" class="menu-icon" />
                                <ion-label>{{ page.title }}</ion-label>

                                <ion-icon 
                                    v-if="route.path === page.url"
                                    slot="end" 
                                    :icon="checkmarkCircle"
                                    class="check-icon"
                                />
                            </ion-item>
                        </ion-menu-toggle>
                    </ion-list>
                </div>
            </ion-content>
        </ion-menu>

        <!-- Main Content -->
        <ion-router-outlet id="main-content" />
    </ion-split-pane>
</template>

<script setup lang="ts">
import {
    IonContent,
    IonIcon,
    IonItem,
    IonLabel,
    IonList,
    IonMenu,
    IonMenuToggle,
    IonRouterOutlet,
    IonSplitPane
} from '@ionic/vue'

import { homeOutline, cubeOutline, checkmarkCircle, logoIonic } from 'ionicons/icons'
import { useRoute } from 'vue-router'

const route = useRoute()

const appPages = [
    { title: 'Home', url: '/home', icon: homeOutline },
    { title: 'Product', url: '/product', icon: cubeOutline },
    { title: 'Contact', url: '/contact', icon: cubeOutline },
    { title: 'DetailPage', url: '/DetailPage', icon: cubeOutline },
    { title: 'Notes', url: '/notes', icon: cubeOutline },
    { title: 'CameraPage', url: '/CameraPage', icon: cubeOutline },
    { title: 'LocationPage', url: '/LocationPage', icon: cubeOutline }
]
</script>

<style scoped>
.menu-container {
    padding: 4px;
    height: 100%;
    display: flex;
    flex-direction: column;
}

/* Header */
.menu-header {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding: 12px 8px;
    margin-bottom: 4px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 8px;
    color: white;
}

.app-logo {
    font-size: 18px;
    opacity: 0.95;
}

.app-title {
    font-weight: 600;
    font-size: 14px;
    color: white;
}

/* Menu */
.menu-list {
    display: flex;
    flex-direction: column;
    gap: 2px;
}

.menu-item {
    margin: 0;
    padding: 6px 10px;
    border-radius: 6px;
    transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
    --background: transparent;
    --color: var(--ion-text-color);
}

.menu-item:active {
    transform: scale(0.97);
}

.menu-item-active {
    --background: linear-gradient(135deg, #667eea10, #764ba210);
    --color: #667eea;
    font-weight: 500;
    border-left: 2px solid #667eea;
    padding-left: 7px;
}

.menu-icon {
    font-size: 18px;
    margin-right: 8px;
}

.check-icon {
    font-size: 16px;
    color: #667eea;
}
</style>
