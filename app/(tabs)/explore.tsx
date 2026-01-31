import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Dimensions,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, { FadeInDown, FadeInRight } from "react-native-reanimated";

const { width } = Dimensions.get("window");

const COLORS = {
  primary: "#2A2D34", // Dark, premium charcoal
  secondary: "#C9A66B", // Gold/Sand accent
  background: "#F8F9FA",
  white: "#FFFFFF",
  gray: "#8E94A3",
  lightGray: "#F0F2F5",
  success: "#4CAF50",
  text: "#1A1D23",
};

const Explore = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Villa", "Beachfront", "Mountain", "Urban"];

  const resorts = [
    {
      id: 1,
      name: "The Royal Paradise",
      location: "Phuket, Thailand",
      price: 3500,
      rating: 4.9,
      reviews: 128,
      image: "https://images.unsplash.com/photo-1501117716987-c8e1ecb21043",
      tag: "Best Seller",
    },
    {
      id: 2,
      name: "Zen Garden Villa",
      location: "Chiang Mai, Thailand",
      price: 2900,
      rating: 4.7,
      reviews: 89,
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
      tag: "Nature",
    },
    {
      id: 3,
      name: "Azure Bay Suite",
      location: "Krabi, Thailand",
      price: 4200,
      rating: 4.8,
      reviews: 156,
      image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
      tag: "Luxury",
    },
    {
      id: 4,
      name: "Mountain Retreat",
      location: "Nan, Thailand",
      price: 1800,
      rating: 4.5,
      reviews: 64,
      image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=2787&auto=format&fit=crop",
      tag: "Quiet",
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* Header Section */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greetingText}>Good Morning,</Text>
          <Text style={styles.userName}>Thanakit 👋</Text>
        </View>
        <TouchableOpacity style={styles.profileButton}>
          <Image
            source={{ uri: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=800&q=80" }}
            style={styles.profileImage}
          />
          <View style={styles.notificationDot} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Search */}
        <Animated.View
          entering={FadeInDown.delay(100).springify()}
          style={styles.searchContainer}
        >
          <Ionicons name="search-outline" size={24} color={COLORS.gray} />
          <TextInput
            placeholder="Find your perfect getaway..."
            placeholderTextColor="#A0A0A0"
            style={styles.searchInput}
          />
          <TouchableOpacity style={styles.filterButton}>
            <Ionicons name="options-outline" size={20} color={COLORS.white} />
          </TouchableOpacity>
        </Animated.View>

        {/* Categories */}
        <Animated.View
          entering={FadeInDown.delay(200).springify()}
          style={styles.categoriesContainer}
        >
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ paddingLeft: 24 }}>
            {categories.map((cat, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.categoryChip,
                  activeCategory === cat && styles.activeCategoryChip,
                  index === categories.length - 1 && { marginRight: 48 }
                ]}
                onPress={() => setActiveCategory(cat)}
              >
                <Text
                  style={[
                    styles.categoryText,
                    activeCategory === cat && styles.activeCategoryText,
                  ]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </Animated.View>

        {/* Featured Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Popular Destinations</Text>
          <Text style={styles.seeAllText}>See all</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingLeft: 24, paddingBottom: 20 }}
          decelerationRate="fast"
          snapToInterval={width * 0.75 + 20}
        >
          {resorts.slice(0, 3).map((item, index) => (
            <Animated.View
              key={item.id}
              entering={FadeInRight.delay(300 + index * 100).springify()}
              style={styles.featuredCard}
            >
              <Image source={{ uri: item.image }} style={styles.featuredImage} />
              <View style={styles.glassOverlay}>
                <View style={styles.tagBadge}>
                  <Text style={styles.tagText}>{item.tag}</Text>
                </View>
                <Text style={styles.featuredTitle}>{item.name}</Text>
                <View style={styles.featuredRow}>
                  <Ionicons name="location-outline" size={16} color={COLORS.white} />
                  <Text style={styles.featuredLocation}>{item.location}</Text>
                </View>
                <View style={styles.featuredPriceRow}>
                  <Text style={styles.featuredPrice}>฿{item.price.toLocaleString()}</Text>
                  <View style={styles.ratingBadge}>
                    <Ionicons name="star" size={12} color={COLORS.white} />
                    <Text style={styles.ratingValue}>{item.rating}</Text>
                  </View>
                </View>
              </View>
            </Animated.View>
          ))}
        </ScrollView>

        {/* Recommended List */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recommended for you</Text>
        </View>

        <View style={styles.verticalList}>
          {resorts.map((item, index) => (
            <Animated.View
              key={`v-${item.id}`}
              entering={FadeInDown.delay(600 + index * 100).duration(600)}
              style={styles.listCard}
            >
              <Image source={{ uri: item.image }} style={styles.listImage} />
              <View style={styles.listContent}>
                <View style={styles.listHeader}>
                  <Text style={styles.listTitle}>{item.name}</Text>
                  <TouchableOpacity>
                    <Ionicons name="heart-outline" size={20} color={COLORS.primary} />
                  </TouchableOpacity>
                </View>
                <Text style={styles.listLocation}>
                  <Ionicons name="location-sharp" size={14} color={COLORS.secondary} /> {item.location}
                </Text>

                <View style={styles.listFooter}>
                  <View style={styles.reviewContainer}>
                    <Ionicons name="star" size={14} color="#FFD700" />
                    <Text style={styles.reviewText}>{item.rating} ({item.reviews})</Text>
                  </View>
                  <Text style={styles.listPrice}>
                    ฿{item.price.toLocaleString()} <Text style={styles.perNight}>/night</Text>
                  </Text>
                </View>
              </View>
            </Animated.View>
          ))}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
};

export default Explore;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 20,
  },
  greetingText: {
    fontSize: 14,
    color: COLORS.gray,
    fontFamily: "System",
  },
  userName: {
    fontSize: 24,
    fontWeight: "bold",
    color: COLORS.primary,
    marginTop: 4,
  },
  profileButton: {
    position: "relative",
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  profileImage: {
    width: 48,
    height: 48,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  notificationDot: {
    position: "absolute",
    top: 0,
    right: 0,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: "#FF5252",
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 24,
    backgroundColor: COLORS.white,
    borderRadius: 20,
    paddingHorizontal: 16,
    height: 56,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
    elevation: 2,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: COLORS.text,
  },
  filterButton: {
    backgroundColor: COLORS.primary,
    width: 40,
    height: 40,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  categoriesContainer: {
    marginBottom: 24,
  },
  categoryChip: {
    paddingHorizontal: 22,
    paddingVertical: 12,
    backgroundColor: COLORS.white,
    borderRadius: 30,
    marginRight: 10,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
  },
  activeCategoryChip: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.gray,
  },
  activeCategoryText: {
    color: COLORS.secondary,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.text,
  },
  seeAllText: {
    fontSize: 14,
    color: COLORS.secondary,
    fontWeight: "600",
  },
  featuredCard: {
    width: width * 0.75,
    height: 380,
    marginRight: 20,
    borderRadius: 32,
    overflow: "hidden",
    position: "relative",
    backgroundColor: COLORS.gray,
  },
  featuredImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  glassOverlay: {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: "rgba(20, 20, 20, 0.75)",
    borderRadius: 24,
    padding: 20,
    // backdropFilter using blur would need expo-blur view, simulating with dark sleek bg
  },
  tagBadge: {
    backgroundColor: COLORS.secondary,
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    marginBottom: 10,
  },
  tagText: {
    color: COLORS.text,
    fontSize: 10,
    fontWeight: "800",
    textTransform: "uppercase",
  },
  featuredTitle: {
    fontSize: 22,
    color: COLORS.white,
    fontWeight: "bold",
    marginBottom: 6,
  },
  featuredRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  featuredLocation: {
    color: "#DDD",
    fontSize: 13,
    marginLeft: 6,
  },
  featuredPriceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  featuredPrice: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: "bold",
  },
  ratingBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  ratingValue: {
    color: COLORS.white,
    marginLeft: 4,
    fontWeight: "bold",
  },
  verticalList: {
    paddingHorizontal: 24,
  },
  listCard: {
    flexDirection: "row",
    backgroundColor: COLORS.white,
    borderRadius: 20,
    marginBottom: 16,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  listImage: {
    width: 100,
    height: 100,
    borderRadius: 16,
  },
  listContent: {
    flex: 1,
    marginLeft: 16,
    justifyContent: "center",
  },
  listHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  listTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.text,
    flex: 1,
    marginRight: 8,
  },
  listLocation: {
    fontSize: 13,
    color: COLORS.gray,
    marginTop: 4,
  },
  listFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginTop: 12,
  },
  reviewContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  reviewText: {
    fontSize: 12,
    color: COLORS.text,
    marginLeft: 4,
    fontWeight: "600",
  },
  listPrice: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.primary,
  },
  perNight: {
    fontSize: 12,
    fontWeight: "normal",
    color: COLORS.gray,
  },
});
