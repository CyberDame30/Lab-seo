<<template>
  <main class="lot-page">
    <div v-if="loading" class="lot-container lot-loading">Завантаження...</div>

    <div v-else-if="!auction" class="lot-container lot-loading">
      Аукціон не знайдено.
    </div>

    <template v-else>
      <section class="lot-container lot-main">
        <div class="lot-gallery">
          <img class="lot-main-image" :src="activeImage" :alt="auction.title" />

          <div class="lot-thumbs">
            <button
              v-for="(image, index) in galleryImages"
              :key="image + index"
              class="lot-thumb"
              :class="{ active: activeImage === image }"
              type="button"
              @click="activeImage = image"
            >
              <img :src="image" :alt="auction.title" />
            </button>
          </div>
        </div>

        <aside class="lot-info">
          <div class="lot-top-actions">
            <button type="button" @click="shareLot">↗</button>

            <button type="button" @click="toggleFavorite">
              {{ isAuctionSaved ? "♥" : "♡" }} {{ favoriteCount }}
            </button>
          </div>

          <h1>{{ auction.title }}</h1>

          <p class="lot-views">Перегляди: {{ views }}</p>

          <div class="lot-price-row">
            <div>
              <span>Поточна ціна</span>
              <strong>{{ auction.currentPrice.toLocaleString() }} грн.</strong>
            </div>

            <div>
              <span>Ставка</span>
              <input
                v-model.number="bidAmount"
                type="number"
                :min="auction.currentPrice + auction.minStep"
              />
            </div>
          </div>

          <div class="lot-actions">
            <button
              class="bid-button"
              type="button"
              :disabled="bidLoading || auction.isClosed || !auth.isAuthenticated"
              @click="submitBid"
            >
              {{ bidLoading ? "Ставка..." : "Зробити ставку" }}
            </button>

            <button class="heart-button" type="button" @click="toggleFavorite">
              {{ isAuctionSaved ? "♥" : "♡" }}
            </button>

            <span>{{ favoriteCount }}</span>

            <button class="cart-add-button" type="button" @click="toggleCart">
              {{ cartStore.isInCart(auction.id) ? "У кошику" : "Додати в кошик" }}
            </button>

            <button v-if="auth.user?.role === 'ADMIN'" class="delete-auction-btn" type="button" :disabled="deleting" @click="removeAuction">{{ deleting ? "Видалення..." : "Видалити лот" }}
            </button>

          </div>

          <RouterLink
            v-if="!auth.isAuthenticated"
            to="/login"
            class="login-to-bid"
          >
            Увійдіть, щоб зробити ставку
          </RouterLink>

          <p v-if="error" class="form-error">{{ error }}</p>

          <p class="reserve-text">Резервну ціну не досягнуто!</p>

          <ul class="lot-meta-list">
            <li>
              <button class="lot-action-link" type="button" @click="openQuestionModal">
                <span class="meta-icon blue">✉</span>
                Поставити запитання продавцю
              </button>
            </li>

            <li>
              <button class="lot-action-link" type="button" @click="openOfferModal">
                <span class="meta-icon orange">₴</span>
                Зробити пропозицію
              </button>
            </li>

            <li>
              <span class="meta-icon gray">👥</span>
              Зроблено ставок: {{ auction.bids.length }}
            </li>

            <li>
              <span class="meta-icon gray">⏱</span>
              <AuctionTimer :ends-at="auction.endsAt" />
            </li>

            <li>
              <span class="meta-icon green">🌱</span>
              Вартість доставки сплачує: покупець
            </li>

            <li>
              <span class="meta-icon red">✳</span>
              Включено “Антиснайпер”
            </li>
          </ul>
        </aside>
      </section>

      <section class="lot-container seller-section">
        <h2>Про продавця</h2>

        <div class="seller-card">
          <div class="seller-rating">★</div>

          <div class="seller-avatar">
            {{ auction.owner?.email?.[0]?.toUpperCase() || "H" }}
          </div>

          <div class="seller-info">
            <strong>{{ auction.owner?.email || "HammerTime Seller" }}</strong>
            <p>зареєстрований: {{ new Date(auction.createdAt).toLocaleDateString() }}</p>
          </div>

          <button class="seller-button" type="button" @click="activeTab = 'sellerLots'">
            Всі лоти
          </button>

          <button class="seller-button" type="button" @click="activeTab = 'aboutSeller'">
            Про мене
          </button>

          <button
            class="seller-follow"
            type="button"
            :class="{ subscribed }"
            @click="toggleSubscribe"
          >
            {{ subscribed ? "Ви підписані" : "Підписатись" }}
          </button>
        </div>
      </section>

      <section class="lot-container lot-tabs">
        <div class="tabs-head">
          <button
            type="button"
            :class="{ active: activeTab === 'description' }"
            @click="activeTab = 'description'"
          >
            Опис
          </button>

          <button
            type="button"
            :class="{ active: activeTab === 'delivery' }"
            @click="activeTab = 'delivery'"
          >
            Оплата та доставка
          </button>

          <button
            type="button"
            :class="{ active: activeTab === 'bids' }"
            @click="activeTab = 'bids'"
          >
            Ставки
          </button>
        </div>

        <div v-if="activeTab === 'description'" class="lot-description-box">
          <h3>Опис лота</h3>

          <p>
            {{ auction.description || "Опис для цього лота поки що відсутній." }}
          </p>

          <div class="description-grid">
            <p><b>Поточна ціна:</b> {{ auction.currentPrice.toLocaleString() }} грн.</p>
            <p><b>Стартова ціна:</b> {{ auction.startPrice.toLocaleString() }} грн.</p>
            <p><b>Мінімальний крок:</b> {{ auction.minStep.toLocaleString() }} грн.</p>
            <p><b>Стан:</b> {{ auction.isClosed ? "Завершено" : "Активний" }}</p>
          </div>
        </div>

        <div v-if="activeTab === 'delivery'" class="lot-description-box">
          <h3>Оплата та доставка</h3>

          <form class="checkout-form" @submit.prevent="saveDelivery">
            <div class="checkout-grid">
              <label>
                <span>ПІБ отримувача</span>
                <input
                  v-model="checkout.fullName"
                  placeholder="Іваненко Іван Іванович"
                  required
                />
              </label>

              <label>
                <span>Телефон</span>
                <input
                  v-model="checkout.phone"
                  placeholder="+380 XX XXX XX XX"
                  required
                />
              </label>

              <label>
                <span>Email</span>
                <input
                  v-model="checkout.email"
                  type="email"
                  placeholder="example@gmail.com"
                  required
                />
              </label>

              <label>
                <span>Місто</span>
                <input
                  v-model="checkout.city"
                  placeholder="Київ"
                  required
                />
              </label>

              <label>
                <span>Адреса / Відділення</span>
                <input
                  v-model="checkout.address"
                  placeholder="Нова Пошта №12"
                  required
                />
              </label>

              <label>
                <span>Коментар</span>
                <input
                  v-model="checkout.comment"
                  placeholder="Додаткова інформація"
                />
              </label>
            </div>

            <div class="delivery-grid">
              <article class="delivery-card">
                <h4>Спосіб оплати</h4>

                <label>
                  <input v-model="paymentMethod" type="radio" value="card" />
                  Оплата карткою
                </label>

                <label>
                  <input v-model="paymentMethod" type="radio" value="bank" />
                  Банківський переказ
                </label>

                <label>
                  <input v-model="paymentMethod" type="radio" value="cash" />
                  Післяплата
                </label>

                <div v-if="paymentMethod === 'card'" class="card-payment-box">
                  <input
                    v-model="checkout.cardNumber"
                    placeholder="0000 0000 0000 0000"
                  />

                  <div class="card-row">
                    <input
                      v-model="checkout.cardDate"
                      placeholder="MM/YY"
                    />

                    <input
                      v-model="checkout.cardCvv"
                      placeholder="CVV"
                    />
                  </div>
                </div>
              </article>

              <article class="delivery-card">
                <h4>Спосіб доставки</h4>

                <label>
                  <input v-model="deliveryMethod" type="radio" value="nova" />
                  Нова Пошта — 80 грн.
                </label>

                <label>
                  <input v-model="deliveryMethod" type="radio" value="ukr" />
                  Укрпошта — 55 грн.
                </label>

                <label>
                  <input v-model="deliveryMethod" type="radio" value="pickup" />
                  Самовивіз — безкоштовно
                </label>
              </article>
            </div>

            <div class="delivery-summary">
              <strong>До оформлення:</strong>

              <span>{{ paymentLabel }} / {{ deliveryLabel }}</span>

              <span>
                Сума лота:
                {{ auction.currentPrice.toLocaleString() }} грн.
              </span>
            </div>

            <button class="register-btn delivery-save-btn" type="submit">
              Зберегти дані
            </button>

            <p v-if="deliverySaved" class="success-message">
              Дані успішно збережено.
            </p>
          </form>
        </div>

        <div v-if="activeTab === 'bids'" class="lot-description-box">
          <h3>Ставки</h3>

          <div v-if="auction.bids.length === 0" class="empty-state">
            Ставок ще немає.
          </div>

          <div v-else class="bids-list">
            <div v-for="bid in auction.bids" :key="bid.id" class="bid-item">
              <div>
                <strong>{{ bid.user.email }}</strong>
                <span>{{ new Date(bid.createdAt).toLocaleString() }}</span>
              </div>

              <b>{{ bid.amount.toLocaleString() }} грн.</b>
            </div>
          </div>
        </div>

        <div v-if="activeTab === 'sellerLots'" class="lot-description-box">
          <h3>Всі лоти продавця</h3>

          <div class="seller-lots-grid">
            <RouterLink
              v-for="item in sellerLots"
              :key="item.id"
              :to="`/auctions/${item.id}`"
              class="seller-lot-card"
            >
              <img :src="item.imageUrl || fallbackImage" :alt="item.title" />
              <strong>{{ item.title }}</strong>
              <span>{{ item.currentPrice.toLocaleString() }} грн.</span>
            </RouterLink>
          </div>
        </div>

        <div v-if="activeTab === 'aboutSeller'" class="lot-description-box">
          <h3>Про продавця</h3>

          <p>
            Продавець {{ auction.owner?.email || "HammerTime Seller" }} працює з
            платформою HammerTime Auction та має активні лоти в системі.
          </p>

          <div class="seller-profile-mini">
            <p><b>Email:</b> {{ auction.owner?.email || "Немає даних" }}</p>
            <p><b>Кількість лотів:</b> {{ sellerLots.length }}</p>
            <p><b>Рейтинг:</b> ★★★★★</p>
            <p><b>Статус:</b> перевірений продавець</p>
          </div>
        </div>
      </section>

      <div v-if="questionModalOpen" class="winner-backdrop">
        <div class="winner-card modal-form-card">
          <button class="winner-close" type="button" @click="questionModalOpen = false">×</button>

          <h2>Поставити запитання продавцю</h2>

          <textarea
            v-model="questionText"
            placeholder="Напишіть ваше запитання..."
          ></textarea>

          <button class="register-btn" type="button" @click="sendQuestion">
            Надіслати
          </button>

          <p v-if="questionSent" class="success-message">
            Запитання надіслано продавцю.
          </p>
        </div>
      </div>

      <div v-if="offerModalOpen" class="winner-backdrop">
        <div class="winner-card modal-form-card">
          <button class="winner-close" type="button" @click="offerModalOpen = false">×</button>

          <h2>Зробити пропозицію</h2>

          <input
            v-model.number="offerAmount"
            type="number"
            placeholder="Ваша ціна"
          />

          <textarea
            v-model="offerComment"
            placeholder="Коментар до пропозиції..."
          ></textarea>

          <button class="register-btn" type="button" @click="sendOffer">
            Надіслати пропозицію
          </button>

          <p v-if="offerSent" class="success-message">
            Пропозицію надіслано продавцю.
          </p>
        </div>
      </div>

      <div v-if="winnerModalOpen" class="winner-backdrop">
        <div class="winner-card">
          <button class="winner-close" type="button" @click="winnerModalOpen = false">×</button>

          <h2>🏆 Аукціон завершено</h2>

          <p v-if="winner">
            Переможець: <strong>{{ winner.email }}</strong>
          </p>

          <p v-else>Переможця немає — ставок не було.</p>
        </div>
      </div>
    </template>
  </main>
</template>

<script setup lang="ts">
import { RouterLink, useRoute, useRouter } from "vue-router";
import { computed, onMounted, onUnmounted, ref } from "vue";
import AuctionTimer from "../components/AuctionTimer.vue";
import {
  getAuction,
  getAuctionWinner,
  getAuctions,
  placeBid,
  type Auction,
  type Bid
} from "../api/auctions.api";
import { socket } from "../sockets/socket";
import { useAuthStore } from "../stores/auth.store";
import { useSavedStore } from "../stores/saved.store";
import { useCartStore } from "../stores/cart.store";
import { deleteAuction } from "../api/auctions.api";


type BidNewPayload = {
  auctionId: string;
  currentPrice: number;
  bid: Bid;
};

const auth = useAuthStore();
const savedStore = useSavedStore();
const route = useRoute();
const router = useRouter();
const cartStore = useCartStore();
const deleting = ref(false);

const auction = ref<Auction | null>(null);
const allAuctions = ref<Auction[]>([]);

const loading = ref(true);
const bidLoading = ref(false);
const bidAmount = ref(0);
const error = ref("");

const activeImage = ref("");
const activeTab = ref("description");

const views = ref(79);
const subscribed = ref(false);

const questionModalOpen = ref(false);
const offerModalOpen = ref(false);
const questionText = ref("");
const offerAmount = ref<number | null>(null);
const offerComment = ref("");
const questionSent = ref(false);
const offerSent = ref(false);

const paymentMethod = ref("card");
const deliveryMethod = ref("nova");
const deliverySaved = ref(false);

const checkout = ref({
  fullName: "",
  phone: "",
  email: auth.user?.email || "",
  city: "",
  address: "",
  comment: "",
  cardNumber: "",
  cardDate: "",
  cardCvv: ""
});

const winnerModalOpen = ref(false);
const winner = ref<null | { id: string; email: string }>(null);

const fallbackImage =
  "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80";

const galleryImages = computed(() => {
  const image = auction.value?.imageUrl || fallbackImage;
  return [image, image, image, image];
});

const isAuctionSaved = computed(() => {
  if (!auction.value) return false;
  return savedStore.isSaved(auction.value.id);
});

const favoriteCount = computed(() => {
  if (!auction.value) return 0;
  return savedStore.isSaved(auction.value.id) ? 1 : 0;
});

const sellerLots = computed(() => {
  if (!auction.value) return [];

  return allAuctions.value.filter((item) => {
    return item.owner?.id === auction.value?.owner?.id;
  });
});

const paymentLabel = computed(() => {
  if (paymentMethod.value === "card") return "Оплата карткою";
  if (paymentMethod.value === "bank") return "Банківський переказ";
  return "Післяплата";
});

const deliveryLabel = computed(() => {
  if (deliveryMethod.value === "nova") return "Нова Пошта";
  if (deliveryMethod.value === "ukr") return "Укрпошта";
  return "Самовивіз";
});

async function loadAuction() {
  loading.value = true;

  try {
    const data = await getAuction(route.params.id as string);
    auction.value = data;
    activeImage.value = data.imageUrl || fallbackImage;
    bidAmount.value = data.currentPrice + data.minStep;
    allAuctions.value = await getAuctions();

    if (data.isClosed) {
      await loadWinner();
    }
  } finally {
    loading.value = false;
  }
}


async function removeAuction() {
  if (!auction.value) return;

  const confirmed = confirm("Ви точно хочете видалити цей лот?");

  if (!confirmed) return;

  deleting.value = true;
  error.value = "";

  try {
    await deleteAuction(auction.value.id);

    savedStore.remove(auction.value.id);
    cartStore.remove(auction.value.id);

    router.push("/");
  } catch (e: any) {
    error.value =
      e?.response?.data?.message ||
      "Не вдалося видалити лот.";
  } finally {
    deleting.value = false;
  }
}

async function submitBid() {
  if (!auction.value) return;

  error.value = "";
  bidLoading.value = true;

  try {
    await placeBid(auction.value.id, bidAmount.value);
  } catch (e: any) {
    error.value = e?.response?.data?.message || "Помилка ставки.";
  } finally {
    bidLoading.value = false;
  }
}



function openQuestionModal() {
  if (!auth.isAuthenticated) {
    error.value = "Увійдіть, щоб поставити запитання.";
    return;
  }

  questionModalOpen.value = true;
  questionSent.value = false;
}

function toggleCart() {
  if (!auction.value) return;
  cartStore.toggle(auction.value);
}

function openOfferModal() {
  if (!auth.isAuthenticated) {
    error.value = "Увійдіть, щоб зробити пропозицію.";
    return;
  }

  offerAmount.value = auction.value?.currentPrice || null;
  offerModalOpen.value = true;
  offerSent.value = false;
}

function sendQuestion() {
  if (!questionText.value.trim()) return;

  questionSent.value = true;

  setTimeout(() => {
    questionModalOpen.value = false;
    questionText.value = "";
  }, 900);
}

function sendOffer() {
  if (!offerAmount.value) return;

  offerSent.value = true;

  setTimeout(() => {
    offerModalOpen.value = false;
    offerAmount.value = null;
    offerComment.value = "";
  }, 900);
}

function toggleSubscribe() {
  if (!auth.isAuthenticated) {
    error.value = "Увійдіть, щоб підписатися на продавця.";
    return;
  }

  subscribed.value = !subscribed.value;
}

function toggleFavorite() {
  if (!auction.value) return;
  savedStore.toggle(auction.value);
}

function saveDelivery() {
  localStorage.setItem(
    `checkout:${auction.value?.id}`,
    JSON.stringify({
      auctionId: auction.value?.id,
      paymentMethod: paymentMethod.value,
      deliveryMethod: deliveryMethod.value,
      checkout: checkout.value
    })
  );

  deliverySaved.value = true;

  setTimeout(() => {
    deliverySaved.value = false;
  }, 1500);
}

async function shareLot() {
  const url = window.location.href;

  if (navigator.share) {
    await navigator.share({
      title: auction.value?.title || "HammerTime Auction",
      url
    });
    return;
  }

  await navigator.clipboard.writeText(url);
  error.value = "Посилання скопійовано.";
}

async function loadWinner() {
  if (!auction.value) return;

  try {
    const result = await getAuctionWinner(auction.value.id);

    if (result.ok) {
      winner.value = result.winner;
      winnerModalOpen.value = true;
    }
  } catch {
    // ignore
  }
}

function onBidNew(payload: BidNewPayload) {
  if (!auction.value || payload.auctionId !== auction.value.id) return;

  auction.value.currentPrice = payload.currentPrice;
  auction.value.bids.unshift(payload.bid);
  bidAmount.value = payload.currentPrice + auction.value.minStep;
}

onMounted(async () => {
  await loadAuction();

  const auctionId = route.params.id as string;
  socket.emit("auction:join", auctionId);
  socket.on("bid:new", onBidNew);
});

onUnmounted(() => {
  const auctionId = route.params.id as string;
  socket.emit("auction:leave", auctionId);
  socket.off("bid:new", onBidNew);
});


</script>