<template>
  <ion-page>
    <ion-header>
      <ion-toolbar color="dark">
        <ion-title>กล้องถ่ายรูป</ion-title>
        <ion-buttons slot="end">
          <ion-button @click="$router.back()">กลับ</ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding camera-content">
      <div v-if="photo" class="photo-preview">
        <img :src="photo" alt="ภาพที่ถ่าย" />
        <ion-button expand="block" color="light" @click="saveToGallery" class="save-btn">
          บันทึกลงแกลเลอรี
        </ion-button>
      </div>

      <div v-else class="placeholder">
        <ion-icon :icon="cameraOutline" size="large"></ion-icon>
        <p>พร้อมถ่ายรูปแล้ว! 📸</p>
        <p class="sub">ใช้ถ่ายมอเตอร์ไซค์ สภาพรถ หรือปัญหาที่อยากแจ้ง</p>
      </div>

      <ion-fab vertical="bottom" horizontal="center" slot="fixed">
        <ion-fab-button color="primary" @click="takePhoto" :disabled="loading">
          <ion-icon :icon="cameraOutline"></ion-icon>
        </ion-fab-button>
      </ion-fab>

      <ion-loading :is-open="loading" message="กำลังเปิดกล้อง..." />
      <ion-toast :is-open="!!errorMsg" :message="errorMsg" color="danger" duration="3000" @didDismiss="errorMsg = ''"></ion-toast>
    </ion-content>
  </ion-page>
</template>

<script setup>
import { ref } from 'vue'
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera'
import { Filesystem, Directory } from '@capacitor/filesystem' // ถ้าต้องการ save เอง
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonFab, IonFabButton,
  IonIcon, IonButton, IonButtons, IonLoading, IonToast
} from '@ionic/vue'
import { cameraOutline } from 'ionicons/icons'

const photo = ref(null)
const loading = ref(false)
const errorMsg = ref('')

const takePhoto = async () => {
  loading.value = true
  errorMsg.value = ''

  try {
    const image = await Camera.getPhoto({
      quality: 90,
      allowEditing: false,
      resultType: CameraResultType.Uri,
      source: CameraSource.Camera,
      saveToGallery: true, // auto save to gallery (ทำงานบน native)
      correctOrientation: true
    })

    photo.value = image.webPath
    console.log('Photo URI:', image.webPath)
  } catch (err) {
    console.error('Camera error:', err)
    errorMsg.value = err.message?.includes('permission') 
      ? 'กรุณาอนุญาตให้แอปใช้กล้อง' 
      : 'ไม่สามารถถ่ายรูปได้ กรุณาลองใหม่'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.camera-content {
  --background: #111;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.photo-preview img {
  width: 100%;
  max-height: 70vh;
  object-fit: contain;
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.6);
  margin-bottom: 20px;
}

.placeholder {
  color: #aaa;
  font-size: 1.2rem;
}

.placeholder ion-icon {
  font-size: 120px;
  color: #ff3b30;
  margin-bottom: 20px;
}

.sub {
  font-size: 1rem;
  color: #777;
  margin-top: 10px;
}

.save-btn {
  margin-top: 20px;
}
</style>