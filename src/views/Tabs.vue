<template>
  <ion-app>
    <!-- Side Menu -->
    <ion-menu content-id="main">
      <ion-header>
        <ion-toolbar color="danger">
          <ion-title>เมนู</ion-title>
        </ion-toolbar>
      </ion-header>

      <ion-content>
        <ion-list>
          <ion-item router-link="/tabs/home">หน้าแรก</ion-item>
        </ion-list>
      </ion-content>
    </ion-menu>

    <!-- Tabs -->
    <ion-tabs>
      <ion-router-outlet id="main" />

      <ion-tab-bar slot="bottom">
        <ion-tab-button tab="home" href="/tabs/home">
          <ion-label>Home</ion-label>
        </ion-tab-button>
      </ion-tab-bar>
    </ion-tabs>
  </ion-app>
</template>

<script setup lang="ts">
import {
  IonApp,
  IonMenu,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonTabs,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonLabel
} from '@ionic/vue'
</script>
