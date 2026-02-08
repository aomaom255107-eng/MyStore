<template>
    <ion-page>
        <ion-header>
            <ion-toolbar color="primary">
                <ion-title>Products</ion-title>
            </ion-toolbar>
        </ion-header>

        <ion-content class="ion-padding">
            <ion-grid>
                <ion-row class="products-grid">
                    <ion-col size="12" sizeMd="6" sizeLg="4" v-for="product in products" :key="product.id">
                        <ion-card class="product-card">
                            <div class="image-container">
                                <ion-img :src="product.image" alt="Product"></ion-img>
                                <ion-badge v-if="product.promotion" color="danger" class="promotion-badge">
                                    {{ product.promotion }}
                                </ion-badge>
                            </div>

                            <ion-card-header>
                                <ion-card-title class="product-name">{{ product.name }}</ion-card-title>
                            </ion-card-header>

                            <ion-card-content>
                                <p class="description">{{ product.description }}</p>

                                <div class="rating">
                                    <ion-icon name="star" class="star-icon"></ion-icon>
                                    <span>{{ product.rating }}/5</span>
                                </div>

                                <div class="price-section">
                                    <span v-if="product.oldPrice" class="old-price">฿{{ product.oldPrice }}</span>
                                    <span class="new-price">฿{{ product.price }}</span>
                                </div>

                                <ion-button expand="block" color="primary" class="add-btn">
                                    <ion-icon slot="start" name="cart"></ion-icon>
                                    Add to Cart
                                </ion-button>
                            </ion-card-content>
                        </ion-card>
                    </ion-col>
                </ion-row>
            </ion-grid>
        </ion-content>
    </ion-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import {
    IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
    IonGrid, IonRow, IonCol, IonCard, IonCardHeader, IonCardTitle,
    IonCardContent, IonImg, IonBadge, IonButton, IonIcon
} from '@ionic/vue'

const products = ref([])

onMounted(async () => {
    try {
        const response = await fetch('https://fakestoreapi.com/products?limit=10')
        const data = await response.json()

        products.value = data.map((item, index) => ({
            id: item.id,
            name: item.title,
            description: item.description.substring(0, 100) + "...",
            price: Math.floor(item.price * 33),
            oldPrice: Math.floor(item.price * 33 * 1.25),
            promotion: index % 2 === 0 ? 'Sale 25%' : null,
            image: item.image,
            rating: (Math.random() * 2 + 3).toFixed(1)
        }))
    } catch (error) {
        console.error('Error fetching products:', error)
    }
})
</script>

<style scoped>
/* Layout */
.products-grid {
    gap: 24px;
    padding: 12px 0;
}

/* Product Card */
.product-card {
    height: 100%;
    border-radius: 20px;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    overflow: hidden;
    background: linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%);
}

.product-card:hover {
    box-shadow: 0 12px 35px rgba(0, 0, 0, 0.15);
    transform: translateY(-8px);
}

/* Image Section */
.image-container {
    position: relative;
    height: 240px;
    overflow: hidden;
    background: linear-gradient(135deg, #f5f7ff 0%, #f0f2ff 100%);
}

.image-container ion-img {
    height: 100%;
    object-fit: contain;
    padding: 16px;
}

/* Promotion Badge */
.promotion-badge {
    position: absolute;
    top: 12px;
    right: 12px;
    font-weight: 700;
    border-radius: 12px;
    padding: 6px 12px;
}

/* Product Name */
.product-name {
    font-size: 1.1em;
    font-weight: 700;
    line-height: 1.4;
    min-height: 2.8em;
    color: #1a1a1a;
}

/* Description */
.description {
    font-size: 0.85em;
    color: #888;
    margin: 8px 0;
    line-height: 1.5;
}

/* Rating */
.rating {
    display: flex;
    align-items: center;
    gap: 6px;
    margin: 12px 0;
    font-size: 0.9em;
    color: #666;
}

.star-icon {
    color: #ffc107;
    font-size: 1.2em;
}

/* Price Section */
.price-section {
    margin: 16px 0;
    display: flex;
    align-items: center;
    gap: 10px;
}

.old-price {
    text-decoration: line-through;
    color: #bbb;
    font-size: 0.9em;
}

.new-price {
    font-size: 1.6em;
    font-weight: 800;
    background: linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

/* Add to Cart Button */
.add-btn {
    margin-top: 12px;
    font-weight: 700;
    border-radius: 12px;
    letter-spacing: 0.5px;
}
</style>
