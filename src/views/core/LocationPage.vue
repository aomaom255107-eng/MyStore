<template>
  <ion-page>
    <ion-header>
      <ion-toolbar color="dark">
        <ion-title>ตำแหน่งปัจจุบัน</ion-title>
        <ion-buttons slot="end">
          <ion-button @click="$router.back()">กลับ</ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding location-content">
      <ion-card v-if="position">
        <ion-card-header>
          <ion-card-title>ข้อมูลตำแหน่ง</ion-card-title>
          <ion-card-subtitle>อัพเดทล่าสุด: {{ formatDate(position.timestamp) }}</ion-card-subtitle>
        </ion-card-header>
        <ion-card-content>
          <p><strong>ละติจูด (Latitude):</strong> {{ position.coords.latitude.toFixed(6) }}</p>
          <p><strong>ลองจิจูด (Longitude):</strong> {{ position.coords.longitude.toFixed(6) }}</p>
          <p><strong>ความแม่นยำ:</strong> {{ position.coords.accuracy.toFixed(0) }} เมตร</p>
          <p v-if="position.coords.altitude"><strong>ระดับความสูง:</strong> {{ position.coords.altitude.toFixed(1) }} เมตร</p>
          <p v-if="position.coords.speed"><strong>ความเร็ว:</strong> {{ (position.coords.speed * 3.6).toFixed(1) }} กม./ชม.</p>
        </ion-card-content>
      </ion-card>

      <div v-else-if="errorMsg" class="error-box">
        <ion-icon :icon="alertCircleOutline" size="large"></ion-icon>
        <p>{{ errorMsg }}</p>
      </div>

      <div v-else class="loading-box">
        <ion-spinner name="dots"></ion-spinner>
        <p>กำลังดึงตำแหน่ง GPS...</p>
      </div>

      <ion-button expand="block" color="primary" @click="getLocation" :disabled="loading">
        <ion-icon slot="start" :icon="refreshOutline"></ion-icon>
        {{ loading ? 'กำลังโหลด...' : 'รีเฟรชตำแหน่ง' }}
      </ion-button>

      <ion-loading :is-open="loading" message="กำลังขอตำแหน่ง..." />
      <ion-toast :is-open="!!errorMsg" :message="errorMsg" color="danger" duration="4000" @didDismiss="errorMsg = ''"></ion-toast>
    </ion-content>
  </ion-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Geolocation } from '@capacitor/geolocation'
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonCard,
  IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonIcon,
  IonSpinner, IonLoading, IonToast, IonButtons
} from '@ionic/vue'
import { refreshOutline, alertCircleOutline } from 'ionicons/icons'

const position = ref(null)
const loading = ref(false)
const errorMsg = ref('')

const getLocation = async () => {
  loading.value = true
  errorMsg.value = ''

  try {
    const pos = await Geolocation.getCurrentPosition({
      enableHighAccuracy: true,
      timeout: 15000,
      maximumAge: 0
    })
    position.value = pos
  } catch (err) {
    console.error('Geolocation error:', err)
    errorMsg.value = err.message?.includes('permission') 
      ? 'กรุณาอนุญาตให้แอปใช้ตำแหน่ง' 
      : err.message || 'ไม่สามารถดึงตำแหน่งได้ ลองใหม่อีกครั้ง'
  } finally {
    loading.value = false
  }
}

const formatDate = (timestamp) => {
  return new Date(timestamp).toLocaleString('th-TH', { dateStyle: 'medium', timeStyle: 'short' })
}

onMounted(() => {
  getLocation()
})
</script>

<style scoped>
.location-content {
  --background: #111;
  text-align: center;
}

ion-card {
  background: rgba(30, 30, 35, 0.8);
  backdrop-filter: blur(10px);
  border-radius: 20px;
}

.error-box, .loading-box {
  padding: 60px 20px;
  color: #aaa;
}

.error-box ion-icon {
  font-size: 80px;
  color: #ff3b30;
  margin-bottom: 20px;
}
</style>