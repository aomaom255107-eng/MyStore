<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/"></ion-back-button>
        </ion-buttons>
        <ion-title>➕ เพิ่มสินค้าใหม่</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content :fullscreen="true" class="ion-padding">
      <h2>ฟอร์มเพิ่มสินค้า</h2>
      <p>หน้านี้ถูกนำทางมาแบบ Programmatic จากปุ่ม FAB ในหน้าหลัก</p>
      
      <ion-item>
        <ion-input label="ชื่อสินค้า" label-placement="floating"></ion-input>
      </ion-item>
      <ion-item>
        <ion-input label="ราคา" label-placement="floating" type="number"></ion-input>
      </ion-item>
      
      <ion-button expand="block" class="ion-margin-top">บันทึกสินค้า</ion-button>
      
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { 
  IonContent, 
  IonHeader, 
  IonPage, 
  IonTitle, 
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonItem,
  IonInput,
  IonButton
} from '@ionic/vue';
</script>
