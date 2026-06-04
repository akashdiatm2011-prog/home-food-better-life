import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";

const sampleFoods = [
  {
    title: "Homemade Veg Thali",
    price: 120,
    vendor: "Anita's Kitchen",
    meta: "Fresh today · 8 plates left",
  },
  {
    title: "Chicken Biryani",
    price: 180,
    vendor: "Rahul Home Foods",
    meta: "Pickup only · 5 plates left",
  },
];

export default function App() {
  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <Text style={styles.brand}>Home Food Better Life</Text>
          <Text style={styles.title}>Fresh local food with clear pricing.</Text>
          <Text style={styles.copy}>Book today, pay online, pick up or request delivery.</Text>
        </View>

        <Text style={styles.sectionTitle}>Available today</Text>
        {sampleFoods.map((food) => (
          <View key={food.title} style={styles.card}>
            <Text style={styles.cardTitle}>{food.title}</Text>
            <Text style={styles.copy}>{food.vendor}</Text>
            <Text style={styles.copy}>{food.meta}</Text>
            <Text style={styles.price}>INR {food.price}</Text>
          </View>
        ))}

        <View style={styles.checkout}>
          <Text style={styles.sectionTitle}>Checkout preview</Text>
          <Text style={styles.copy}>Food subtotal: INR 240</Text>
          <Text style={styles.copy}>Delivery charge: INR 35</Text>
          <Text style={styles.copy}>Platform charge: INR 10</Text>
          <Text style={styles.total}>Total payable: INR 285</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f8f5ef",
  },
  content: {
    gap: 16,
    padding: 20,
  },
  hero: {
    gap: 8,
    paddingVertical: 12,
  },
  brand: {
    color: "#1f6d54",
    fontSize: 13,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  title: {
    color: "#202124",
    fontSize: 30,
    fontWeight: "800",
    lineHeight: 36,
  },
  sectionTitle: {
    color: "#202124",
    fontSize: 20,
    fontWeight: "800",
  },
  card: {
    gap: 8,
    borderColor: "#ded8ce",
    borderRadius: 8,
    borderWidth: 1,
    padding: 16,
    backgroundColor: "#ffffff",
  },
  cardTitle: {
    color: "#202124",
    fontSize: 18,
    fontWeight: "800",
  },
  copy: {
    color: "#626860",
    fontSize: 15,
    lineHeight: 22,
  },
  price: {
    color: "#206a4f",
    fontSize: 17,
    fontWeight: "800",
  },
  checkout: {
    gap: 8,
    borderColor: "#ded8ce",
    borderRadius: 8,
    borderWidth: 1,
    padding: 16,
    backgroundColor: "#ffffff",
  },
  total: {
    color: "#202124",
    fontSize: 18,
    fontWeight: "800",
  },
});
