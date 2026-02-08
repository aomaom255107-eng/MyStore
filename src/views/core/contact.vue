<template>
    <ion-page>
        <ion-header>
            <ion-toolbar color="primary">
                <ion-title>Contact Us</ion-title>
            </ion-toolbar>
        </ion-header>

        <ion-content class="ion-padding">
            <div class="contact-container">
                <div class="header-section">            
                    <h2>Get in Touch</h2>
                    <p class="subtitle">We'd love to hear from you</p>
                </div>
                <form @submit.prevent="submitForm" class="contact-form">
                    <ion-item class="form-item">
                        <ion-label position="floating">Name</ion-label>
                        <ion-input v-model="name" required></ion-input>
                    </ion-item>
                    <ion-item class="form-item">
                        <ion-label position="floating">Email</ion-label>
                        <ion-input type="email" v-model="email" required></ion-input>
                    </ion-item>
                    <ion-item class="form-item">
                        <ion-label position="floating">Message</ion-label>
                        <ion-textarea v-model="message" required rows="5"></ion-textarea>
                    </ion-item>
                    <ion-button expand="full" type="submit" class="submit-btn">
                        Send Message
                    </ion-button>
                </form>
            </div>
        </ion-content>
    </ion-page>
</template>

<script setup>
import {
    IonPage,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonItem,
    IonLabel,
    IonInput,
    IonTextarea,
    IonButton
} from '@ionic/vue'
import { ref } from 'vue'

const name = ref('')
const email = ref('')
const message = ref('')

const submitForm = () => {
    console.log('Form submitted:', { name: name.value, email: email.value, message: message.value })
}
</script>

<style scoped>
.contact-container {
    max-width: 500px;
    margin: auto;
    padding: 20px 0;
}

.header-section {
    text-align: center;
    margin-bottom: 40px;
}

h2 {
    font-size: 28px;
    font-weight: 600;
    margin-bottom: 10px;
    color: var(--ion-color-primary);
}

.subtitle {
    font-size: 14px;
    color: #999;
    margin: 0;
}

.contact-form {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.form-item {
    --padding-start: 0;
    --padding-end: 0;
    border-bottom: 2px solid #f0f0f0;
    margin-bottom: 8px;
}

.submit-btn {
    margin-top: 20px;
    font-weight: 600;
    height: 48px;
}
</style>