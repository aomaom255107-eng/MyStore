<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>⚙️ การตั้งค่าและข้อมูลส่วนตัว</ion-title>
        <ion-buttons slot="end">
          <ion-button router-link="/home">
            <ion-icon :icon="close"></ion-icon>
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>
    <ion-content :fullscreen="true" class="ion-padding">
      
      <h2>ข้อมูลผู้ใช้งาน (Preferences Storage)</h2>

      <ion-card>
        <ion-card-header>
          <ion-card-title>ชื่อผู้ใช้งาน</ion-card-title>
        </ion-card-header>
        <ion-card-content>
          <ion-item>
            <ion-input 
              label="กรอกชื่อของคุณ" 
              label-placement="floating" 
              v-model="userNameInput"
            ></ion-input>
          </ion-item>
          <ion-button expand="block" class="ion-margin-top" @click="saveUserName">
            บันทึกชื่อ
          </ion-button>
        </ion-card-content>
      </ion-card>

      <ion-card class="ion-margin-top">
        <ion-card-header>
          <ion-card-title>การตั้งค่าแอป</ion-card-title>
        </ion-card-header>
        <ion-card-content>
          <ion-item>
            <ion-label>โหมดมืด (Dark Mode)</ion-label>
            <ion-toggle :checked="isDarkMode" @ionChange="toggleDarkMode"></ion-toggle>
          </ion-item>
        </ion-card-content>
      </ion-card>

      <ion-list class="ion-margin-top">
        <ion-list-header>สถานะปัจจุบัน</ion-list-header>
        <ion-item>
          <ion-label>
            <h3>ชื่อผู้ใช้ที่บันทึกไว้:</h3>
            <p>**{{ savedUserName || 'ไม่มีข้อมูล' }}**</p>
          </ion-label>
        </ion-item>
        <ion-item>
          <ion-label>
            <h3>สถานะ Dark Mode:</h3>
            <p>**{{ isDarkMode ? 'เปิด' : 'ปิด' }}**</p>
          </ion-label>
        </ion-item>
      </ion-list>

      <ion-button color="danger" expand="block" class="ion-margin-top" @click="clearAllData">
        ล้างข้อมูลทั้งหมด
      </ion-button>

    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { Preferences } from '@capacitor/preferences';
import { close } from 'ionicons/icons';

 
import { 
  IonContent, 
  IonHeader, 
  IonPage, 
  IonTitle, 
  IonToolbar,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonItem,
  IonInput,
  IonButton,
  IonToggle,
  IonLabel,
  IonList,
  IonListHeader
} from '@ionic/vue';

// ตัวแปร Reactive สำหรับเก็บสถานะ
const userNameInput = ref('');
const savedUserName = ref('');
const isDarkMode = ref(false);

// 1. ฟังก์ชันบันทึกชื่อผู้ใช้ (Set String Data)
const saveUserName = async () => {
  if (userNameInput.value) {
    // ใช้ Preferences.set เพื่อบันทึกข้อมูล (Key: 'userName', Value: ชื่อผู้ใช้)
    await Preferences.set({
      key: 'userName',
      value: userNameInput.value,
    });
    savedUserName.value = userNameInput.value;
    console.log('User Name Saved:', userNameInput.value);
  }
};

// 2. ฟังก์ชันสลับโหมดมืด (Set Boolean Data)
const toggleDarkMode = async (event: CustomEvent) => {
  const isChecked = event.detail.checked;
  isDarkMode.value = isChecked;

  // ใช้ Preferences.set เพื่อบันทึกสถานะ (Capacitor เก็บเป็น String)
  await Preferences.set({
    key: 'darkModeState',
    value: isChecked.toString(),
  });
  console.log('Dark Mode Toggled:', isChecked);
};

// 3. ฟังก์ชันดึงข้อมูลทั้งหมดเมื่อโหลดหน้า (Get Data)
const loadPreferences = async () => {
  // ดึงชื่อผู้ใช้
  const { value: storedName } = await Preferences.get({ key: 'userName' });
  if (storedName) {
    savedUserName.value = storedName;
    userNameInput.value = storedName; // โหลดชื่อกลับไปที่ Input ด้วย
  }

  // ดึงสถานะ Dark Mode
  const { value: storedMode } = await Preferences.get({ key: 'darkModeState' });
  // แปลง String กลับเป็น Boolean
  isDarkMode.value = storedMode === 'true'; 
};

// 4. ฟังก์ชันล้างข้อมูลทั้งหมด
const clearAllData = async () => {
    // ใช้ Preferences.clear เพื่อล้างข้อมูลทั้งหมดที่เก็บโดย Preferences API
    await Preferences.clear();
    savedUserName.value = '';
    userNameInput.value = '';
    isDarkMode.value = false;
    console.log('All Preferences Cleared');
};


// โหลดข้อมูลทันทีที่ Component ถูกสร้าง
onMounted(() => {
  loadPreferences();
});
</script>
