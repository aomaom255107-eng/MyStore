<template>
  <ion-page>
    <ion-header class="ion-no-border">
      <ion-toolbar class="main-toolbar">
        <ion-buttons slot="start">
          <div class="user-avatar-small ion-margin-start">
            <img src="https://api.dicebear.com/7.x/bottts/svg?seed=Honda" />
          </div>
        </ion-buttons>
        <ion-title class="ion-text-center">
          <div class="logo-text">HONDA <span class="red-italic">M.2</span></div>
        </ion-title>
        <ion-buttons slot="end">
          <ion-button class="header-icon-btn" @click="goLocation">
            <ion-icon :icon="locationOutline"></ion-icon>
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true" class="ion-padding-bottom main-bg">
      <div class="top-glow"></div>

      <div class="welcome-header ion-padding">
        <p class="text-dim">Ready for a ride?</p>
        <h1 class="main-headline">Find Your <span class="outline-text">Next</span> <br>Motorcycle</h1>
      </div>

      <ion-grid class="ion-padding-horizontal">
        <ion-row>
          <ion-col size="6">
            <ion-card button router-link="/product" class="premium-menu-card">
              <div class="card-gradient red-grad"></div>
              <ion-card-content class="menu-content">
                <div class="icon-floating">
                  <ion-icon :icon="bicycleOutline"></ion-icon>
                </div>
                <div class="menu-text">
                  <h3>สินค้า</h3>
                  <p>Inventory</p>
                </div>
              </ion-card-content>
            </ion-card>
          </ion-col>

          <ion-col size="6">
            <ion-card button router-link="/notes" class="premium-menu-card">
              <div class="card-gradient blue-grad"></div>
              <ion-card-content class="menu-content">
                <div class="icon-floating">
                  <ion-icon :icon="documentTextOutline"></ion-icon>
                </div>
                <div class="menu-text">
                  <h3>โน้ต</h3>
                  <p>Report Log</p>
                </div>
              </ion-card-content>
            </ion-card>
          </ion-col>

          <ion-col size="6">
            <ion-card button router-link="/detail" class="premium-menu-card">
              <div class="card-gradient gold-grad"></div>
              <ion-card-content class="menu-content">
                <div class="icon-floating">
                  <ion-icon :icon="readerOutline"></ion-icon>
                </div>
                <div class="menu-text">
                  <h3>ข้อมูลรถ</h3>
                  <p>Technical</p>
                </div>
              </ion-card-content>
            </ion-card>
          </ion-col>

          <ion-col size="6">
            <ion-card button router-link="/contact" class="premium-menu-card">
              <div class="card-gradient green-grad"></div>
              <ion-card-content class="menu-content">
                <div class="icon-floating">
                  <ion-icon :icon="chatbubblesOutline"></ion-icon>
                </div>
                <div class="menu-text">
                  <h3>ติดต่อเรา</h3>
                  <p>24h Support</p>
                </div>
              </ion-card-content>
            </ion-card>
          </ion-col>
        </ion-row>

        <ion-row>
          <ion-col size="12">
            <div class="camera-banner" @click="goCamera">
              <ion-icon :icon="cameraOutline" class="ion-margin-end"></ion-icon>
              <span>Scan Vehicle with AI Camera</span>
            </div>
          </ion-col>
        </ion-row>
      </ion-grid>
    </ion-content>
  </ion-page>
</template>

<script setup>
import { 
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, 
  IonGrid, IonRow, IonCol, IonCard, IonCardContent, 
  IonButtons, IonButton, IonIcon 
} from '@ionic/vue';
import { 
  cameraOutline, locationOutline, bicycleOutline, 
  documentTextOutline, chatbubblesOutline, readerOutline 
} from 'ionicons/icons';
import { useRouter } from 'vue-router';

const router = useRouter();
const goCamera = () => router.push('/camera');
const goLocation = () => router.push('/location');
</script>

<style scoped>
/* 1. Global Setup */
.main-bg {
  --background: #050505; /* ดำสนิทแบบ OLED */
}

.top-glow {
  position: absolute;
  top: -50px;
  left: 50%;
  transform: translateX(-50%);
  width: 200px;
  height: 200px;
  background: radial-gradient(circle, rgba(255, 59, 48, 0.15) 0%, transparent 70%);
  z-index: 0;
  pointer-events: none;
}

/* 2. Header */
.main-toolbar {
  --background: #050505;
  --border-width: 0;
  padding-top: 10px;
}

.logo-text {
  font-weight: 800;
  letter-spacing: 2px;
  color: #fff;
}

.red-italic {
  color: #ff3b30;
  font-style: italic;
  font-weight: 400;
}

.user-avatar-small {
  width: 35px;
  height: 35px;
  border-radius: 10px;
  background: #1c1c1e;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.header-icon-btn {
  --color: #8e8e93;
  font-size: 1.2rem;
}

/* 3. Welcome Section */
.welcome-header {
  margin-top: 20px;
}

.text-dim {
  color: #8e8e93;
  font-size: 0.9rem;
  margin-bottom: 5px;
}

.main-headline {
  color: #fff;
  font-size: 2.4rem;
  font-weight: 800;
  line-height: 1.1;
  margin: 0;
}

.outline-text {
  -webkit-text-stroke: 1px rgba(255, 255, 255, 0.3);
  color: transparent;
}

/* 4. Premium Cards */
.premium-menu-card {
  --background: #121214;
  border-radius: 24px;
  margin: 8px 0;
  border: 1px solid rgba(255, 255, 255, 0.05);
  position: relative;
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
}

.premium-menu-card:active {
  transform: translateY(4px) scale(0.96);
  border-color: rgba(255, 255, 255, 0.1);
}

.card-gradient {
  position: absolute;
  top: 0;
  left: 0;
  width: 4px;
  height: 100%;
}

.red-grad { background: #ff3b30; box-shadow: 4px 0 15px rgba(255, 59, 48, 0.3); }
.blue-grad { background: #0a84ff; box-shadow: 4px 0 15px rgba(10, 132, 255, 0.3); }
.gold-grad { background: #ffd60a; box-shadow: 4px 0 15px rgba(255, 214, 10, 0.3); }
.green-grad { background: #30d158; box-shadow: 4px 0 15px rgba(48, 209, 88, 0.3); }

.menu-content {
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.icon-floating {
  font-size: 1.8rem;
  color: #fff;
  background: rgba(255, 255, 255, 0.03);
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 15px;
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.menu-text h3 {
  color: #fff;
  font-weight: 700;
  font-size: 1.1rem;
  margin: 0;
}

.menu-text p {
  color: #636366;
  font-size: 0.75rem;
  margin-top: 4px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

/* 5. Camera Banner */
.camera-banner {
  background: linear-gradient(90deg, #1c1c1e, #121214);
  margin-top: 10px;
  padding: 18px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  border: 1px dashed rgba(255, 255, 255, 0.1);
  font-weight: 600;
  font-size: 0.9rem;
}

.camera-banner ion-icon {
  font-size: 1.4rem;
  color: #ff3b30;
}
</style>