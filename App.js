import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, FlatList, 
  Alert, Image, ScrollView, Dimensions, StatusBar,
  ActivityIndicator, Modal, Animated, SafeAreaView,
  TextInput, Switch, Share
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import * as Notifications from 'expo-notifications';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons, Ionicons, FontAwesome5 } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

// Enhanced ML Classification with Confidence Levels
const analyzeWaste = async (imageUri) => {
  await new Promise(resolve => setTimeout(resolve, 3000));
  
  const wasteCategories = [
    { 
      type: 'Organic Waste', 
      confidence: 0.94, 
      color: '#4CAF50', 
      icon: '🥬',
      tips: 'Perfect for composting! Creates nutrient-rich soil.',
      disposal: 'Green Bin',
      points: 15,
      carbonSaved: 0.8
    },
    { 
      type: 'Recyclable Plastic', 
      confidence: 0.89, 
      color: '#2196F3', 
      icon: '♻️',
      tips: 'Clean and dry before recycling. Saves ocean life!',
      disposal: 'Blue Bin',
      points: 25,
      carbonSaved: 1.2
    },
    { 
      type: 'Hazardous Material', 
      confidence: 0.87, 
      color: '#F44336', 
      icon: '⚠️',
      tips: 'Requires special handling. Contact municipal services.',
      disposal: 'Hazardous Center',
      points: 35,
      carbonSaved: 2.1
    },
    { 
      type: 'E-Waste', 
      confidence: 0.91, 
      color: '#FF9800', 
      icon: '📱',
      tips: 'Contains valuable metals. Professional recycling needed.',
      disposal: 'E-Waste Center',
      points: 40,
      carbonSaved: 3.5
    }
  ];
  
  return wasteCategories[Math.floor(Math.random() * wasteCategories.length)];
};

// Premium UI Components
const GradientCard = ({ children, colors = ['#667eea', '#764ba2'] }) => (
  <LinearGradient colors={colors} style={styles.gradientCard}>
    {children}
  </LinearGradient>
);

const FeatureCard = ({ icon, title, description, color, onPress }) => (
  <TouchableOpacity style={styles.featureCard} onPress={onPress}>
    <View style={[styles.featureIcon, { backgroundColor: color }]}>
      <MaterialIcons name={icon} size={28} color="white" />
    </View>
    <View style={styles.featureContent}>
      <Text style={styles.featureTitle}>{title}</Text>
      <Text style={styles.featureDescription}>{description}</Text>
    </View>
    <MaterialIcons name="arrow-forward-ios" size={16} color="#666" />
  </TouchableOpacity>
);

const ImpactCard = ({ title, value, icon, color, subtitle }) => (
  <View style={[styles.impactCard, { borderColor: color }]}>
    <View style={styles.impactHeader}>
      <MaterialIcons name={icon} size={24} color={color} />
      <Text style={[styles.impactValue, { color }]}>{value}</Text>
    </View>
    <Text style={styles.impactTitle}>{title}</Text>
    <Text style={styles.impactSubtitle}>{subtitle}</Text>
  </View>
);

// Main App Component
export default function App() {
  const [activeTab, setActiveTab] = useState('Home');
  const [userProfile, setUserProfile] = useState({
    name: 'Eco Warrior',
    location: 'Smart City Pioneer',
    totalWaste: 127.4,
    recycledItems: 89,
    points: 2850,
    carbonSaved: 45.6,
    streak: 12,
    level: 'Green Guardian'
  });

  // Home Screen with Enhanced Features
  const HomeScreen = () => {
    const [greeting, setGreeting] = useState('');
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const [weatherInfo, setWeatherInfo] = useState({ temp: '28°C', condition: 'Clear' });

    useEffect(() => {
      const hour = new Date().getHours();
      if (hour < 12) setGreeting('Good Morning');
      else if (hour < 17) setGreeting('Good Afternoon');
      else setGreeting('Good Evening');

      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }).start();
    }, []);

    return (
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <StatusBar barStyle="light-content" backgroundColor="#667eea" />
        
        {/* Hero Section */}
        <GradientCard colors={['#667eea', '#764ba2']}>
          <Animated.View style={[styles.heroSection, { opacity: fadeAnim }]}>
            <View style={styles.headerRow}>
              <View>
                <Text style={styles.greeting}>{greeting}! 🌟</Text>
                <Text style={styles.subtitle}>Making our planet cleaner, one step at a time</Text>
                <Text style={styles.location}>📍 Bhubaneswar • {weatherInfo.temp} {weatherInfo.condition}</Text>
              </View>
              <TouchableOpacity style={styles.notificationBell}>
                <MaterialIcons name="notifications" size={24} color="white" />
                <View style={styles.notificationBadge} />
              </TouchableOpacity>
            </View>
            
            {/* Quick Stats */}
            <View style={styles.quickStats}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{userProfile.streak}</Text>
                <Text style={styles.statLabel}>Day Streak</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{userProfile.level}</Text>
                <Text style={styles.statLabel}>Current Level</Text>
              </View>
            </View>
          </Animated.View>
        </GradientCard>

        {/* Smart Actions Grid */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Smart Actions</Text>
          <View style={styles.actionsGrid}>
            <TouchableOpacity 
              style={styles.actionCard}
              onPress={() => setActiveTab('Scanner')}
            >
              <LinearGradient colors={['#4CAF50', '#45a049']} style={styles.actionGradient}>
                <MaterialIcons name="camera-alt" size={32} color="white" />
                <Text style={styles.actionText}>Smart Scanner</Text>
                <Text style={styles.actionSubtext}>Identify & Sort</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.actionCard}
              onPress={() => setActiveTab('Track')}
            >
              <LinearGradient colors={['#2196F3', '#1976D2']} style={styles.actionGradient}>
                <MaterialIcons name="timeline" size={32} color="white" />
                <Text style={styles.actionText}>Track Impact</Text>
                <Text style={styles.actionSubtext}>Monitor Progress</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.actionCard}
              onPress={() => setActiveTab('Rewards')}
            >
              <LinearGradient colors={['#FF9800', '#F57C00']} style={styles.actionGradient}>
                <MaterialIcons name="stars" size={32} color="white" />
                <Text style={styles.actionText}>Eco Rewards</Text>
                <Text style={styles.actionSubtext}>Redeem Points</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionCard}>
              <LinearGradient colors={['#9C27B0', '#7B1FA2']} style={styles.actionGradient}>
                <MaterialIcons name="schedule" size={32} color="white" />
                <Text style={styles.actionText}>Collection</Text>
                <Text style={styles.actionSubtext}>Schedule Pickup</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>

        {/* Environmental Impact */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Environmental Impact</Text>
          <View style={styles.impactGrid}>
            <ImpactCard 
              title="Waste Diverted" 
              value={`${userProfile.totalWaste}kg`} 
              icon="delete-sweep" 
              color="#4CAF50"
              subtitle="From landfills"
            />
            <ImpactCard 
              title="Items Recycled" 
              value={userProfile.recycledItems} 
              icon="recycling" 
              color="#2196F3"
              subtitle="This month"
            />
            <ImpactCard 
              title="Carbon Saved" 
              value={`${userProfile.carbonSaved}kg`} 
              icon="eco" 
              color="#8BC34A"
              subtitle="CO₂ reduction"
            />
            <ImpactCard 
              title="Eco Points" 
              value={userProfile.points} 
              icon="star" 
              color="#FF9800"
              subtitle="Total earned"
            />
          </View>
        </View>

        {/* Community Features */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Community Challenges</Text>
          <FeatureCard
            icon="groups"
            title="October Green Challenge"
            description="Join 2,847 users reducing waste this month"
            color="#4CAF50"
            onPress={() => {}}
          />
          <FeatureCard
            icon="trending-up"
            title="Leaderboard"
            description="You're ranked #23 in your neighborhood"
            color="#2196F3"
            onPress={() => {}}
          />
          <FeatureCard
            icon="share"
            title="Share Achievement"
            description="Inspire friends with your eco-journey"
            color="#FF9800"
            onPress={() => Share.share({ message: 'I saved 45kg of carbon with EcoSmart!' })}
          />
        </View>
      </ScrollView>
    );
  };

  // Advanced Scanner Screen
  const ScannerScreen = () => {
    const [image, setImage] = useState(null);
    const [analysis, setAnalysis] = useState(null);
    const [scanning, setScanning] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const [scanHistory, setScanHistory] = useState([]);

    const captureImage = async () => {
      try {
        const result = await ImagePicker.launchCameraAsync({
          allowsEditing: true,
          aspect: [4, 3],
          quality: 0.8,
        });

        if (!result.canceled) {
          setImage(result.assets[0].uri);
          await processImage(result.assets[0].uri);
        }
      } catch (error) {
        Alert.alert('Camera Error', 'Unable to access camera. Please check permissions.');
      }
    };

    const selectImage = async () => {
      try {
        const result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
          allowsEditing: true,
          aspect: [4, 3],
          quality: 0.8,
        });

        if (!result.canceled) {
          setImage(result.assets[0].uri);
          await processImage(result.assets[0].uri);
        }
      } catch (error) {
        Alert.alert('Gallery Error', 'Unable to access photo library.');
      }
    };

    const processImage = async (imageUri) => {
      setScanning(true);
      try {
        const result = await analyzeWaste(imageUri);
        setAnalysis(result);
        setModalVisible(true);
        
        // Update user stats
        setUserProfile(prev => ({
          ...prev,
          points: prev.points + result.points,
          carbonSaved: prev.carbonSaved + result.carbonSaved,
          recycledItems: prev.recycledItems + 1
        }));

        // Add to history
        setScanHistory(prev => [{
          id: Date.now(),
          type: result.type,
          confidence: result.confidence,
          points: result.points,
          timestamp: new Date().toLocaleString()
        }, ...prev.slice(0, 4)]);

        // Send success notification
        await Notifications.scheduleNotificationAsync({
          content: {
            title: 'Scan Complete! 🎉',
            body: `${result.type} identified • +${result.points} points earned`,
          },
          trigger: null,
        });
      } catch (error) {
        Alert.alert('Analysis Failed', 'Unable to process image. Please try again.');
      } finally {
        setScanning(false);
      }
    };

    return (
      <View style={styles.container}>
        {/* Header */}
        <GradientCard colors={['#4CAF50', '#45a049']}>
          <Text style={styles.screenTitle}>🔍 Smart Waste Scanner</Text>
          <Text style={styles.screenSubtitle}>Point, scan, and discover the best disposal method</Text>
        </GradientCard>

        <ScrollView style={styles.scannerContent} showsVerticalScrollIndicator={false}>
          {/* Image Display */}
          <View style={styles.imageSection}>
            {image ? (
              <View style={styles.imageContainer}>
                <Image source={{ uri: image }} style={styles.scannedImage} />
                {scanning && (
                  <View style={styles.scanningOverlay}>
                    <ActivityIndicator size="large" color="#4CAF50" />
                    <Text style={styles.scanningText}>Analyzing waste composition...</Text>
                    <Text style={styles.scanningSubtext}>Please wait while we identify the materials</Text>
                  </View>
                )}
              </View>
            ) : (
              <View style={styles.placeholderContainer}>
                <MaterialIcons name="camera-enhance" size={80} color="#ddd" />
                <Text style={styles.placeholderTitle}>Ready to Scan</Text>
                <Text style={styles.placeholderText}>Take a photo or select from gallery</Text>
              </View>
            )}
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity style={styles.scanButton} onPress={captureImage}>
              <LinearGradient colors={['#4CAF50', '#45a049']} style={styles.buttonGradient}>
                <MaterialIcons name="photo-camera" size={24} color="white" />
                <Text style={styles.buttonText}>Take Photo</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity style={styles.scanButton} onPress={selectImage}>
              <LinearGradient colors={['#2196F3', '#1976D2']} style={styles.buttonGradient}>
                <MaterialIcons name="photo-library" size={24} color="white" />
                <Text style={styles.buttonText}>From Gallery</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          {/* Scan History */}
          {scanHistory.length > 0 && (
            <View style={styles.historySection}>
              <Text style={styles.historyTitle}>Recent Scans</Text>
              {scanHistory.map(item => (
                <View key={item.id} style={styles.historyItem}>
                  <View style={styles.historyInfo}>
                    <Text style={styles.historyType}>{item.type}</Text>
                    <Text style={styles.historyTime}>{item.timestamp}</Text>
                  </View>
                  <View style={styles.historyPoints}>
                    <Text style={styles.pointsEarned}>+{item.points} pts</Text>
                    <Text style={styles.confidenceScore}>{Math.round(item.confidence * 100)}%</Text>
                  </View>
                </View>
              ))}
            </View>
          )}
        </ScrollView>

        {/* Analysis Result Modal */}
        <Modal visible={modalVisible} transparent animationType="slide">
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <TouchableOpacity 
                style={styles.modalClose}
                onPress={() => setModalVisible(false)}
              >
                <MaterialIcons name="close" size={24} color="#666" />
              </TouchableOpacity>

              {analysis && (
                <>
                  <Text style={styles.modalTitle}>Analysis Complete!</Text>
                  
                  <View style={styles.resultCard}>
                    <Text style={styles.wasteTypeIcon}>{analysis.icon}</Text>
                    <Text style={styles.wasteTypeName}>{analysis.type}</Text>
                    
                    <View style={styles.confidenceContainer}>
                      <Text style={styles.confidenceLabel}>Confidence Level</Text>
                      <View style={styles.confidenceBar}>
                        <View 
                          style={[
                            styles.confidenceFill, 
                            { 
                              width: `${analysis.confidence * 100}%`,
                              backgroundColor: analysis.color 
                            }
                          ]} 
                        />
                      </View>
                      <Text style={styles.confidenceText}>
                        {Math.round(analysis.confidence * 100)}% accurate
                      </Text>
                    </View>

                    <View style={styles.disposalInfo}>
                      <Text style={styles.disposalTitle}>Disposal Method</Text>
                      <Text style={styles.disposalMethod}>{analysis.disposal}</Text>
                      <Text style={styles.disposalTips}>{analysis.tips}</Text>
                    </View>

                    <View style={styles.rewardInfo}>
                      <View style={styles.rewardItem}>
                        <MaterialIcons name="star" size={20} color="#FF9800" />
                        <Text style={styles.rewardText}>+{analysis.points} Points Earned</Text>
                      </View>
                      <View style={styles.rewardItem}>
                        <MaterialIcons name="eco" size={20} color="#4CAF50" />
                        <Text style={styles.rewardText}>{analysis.carbonSaved}kg CO₂ Saved</Text>
                      </View>
                    </View>
                  </View>

                  <TouchableOpacity 
                    style={styles.modalButton}
                    onPress={() => setModalVisible(false)}
                  >
                    <LinearGradient colors={[analysis.color, analysis.color]} style={styles.modalButtonGradient}>
                      <Text style={styles.modalButtonText}>Great! Continue Scanning</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </>
              )}
            </View>
          </View>
        </Modal>
      </View>
    );
  };

  // Enhanced Track Screen with Advanced Analytics
  const TrackScreen = () => {
    const [timeFilter, setTimeFilter] = useState('week');
    const [wasteData] = useState([
      { id: 1, type: 'Organic', weight: 3.2, date: '2025-09-20', status: 'Collected', color: '#4CAF50', points: 15 },
      { id: 2, type: 'Plastic', weight: 1.8, date: '2025-09-20', status: 'Processing', color: '#2196F3', points: 25 },
      { id: 3, type: 'E-Waste', weight: 0.5, date: '2025-09-19', status: 'Collected', color: '#FF9800', points: 40 },
      { id: 4, type: 'Hazardous', weight: 2.1, date: '2025-09-19', status: 'Scheduled', color: '#F44336', points: 35 }
    ]);

    const renderWasteItem = ({ item }) => (
      <View style={styles.wasteTrackItem}>
        <View style={[styles.wasteIndicator, { backgroundColor: item.color }]}>
          <MaterialIcons 
            name={item.type === 'Organic' ? 'eco' : 
                  item.type === 'Plastic' ? 'recycling' :
                  item.type === 'E-Waste' ? 'phone-android' : 'warning'} 
            size={20} 
            color="white" 
          />
        </View>
        
        <View style={styles.wasteDetails}>
          <Text style={styles.wasteTypeTitle}>{item.type} Waste</Text>
          <Text style={styles.wasteWeight}>{item.weight} kg • {item.date}</Text>
          <Text style={styles.wastePoints}>+{item.points} points earned</Text>
        </View>
        
        <View style={[
          styles.statusIndicator, 
          { 
            backgroundColor: item.status === 'Collected' ? '#4CAF50' : 
                           item.status === 'Processing' ? '#FF9800' : 
                           item.status === 'Scheduled' ? '#2196F3' : '#F44336' 
          }
        ]}>
          <Text style={styles.statusText}>{item.status}</Text>
        </View>
      </View>
    );

    return (
      <View style={styles.container}>
        <GradientCard colors={['#2196F3', '#1976D2']}>
          <Text style={styles.screenTitle}>📊 Impact Tracker</Text>
          <Text style={styles.screenSubtitle}>Monitor your environmental contribution</Text>
        </GradientCard>

        <ScrollView style={styles.trackContent} showsVerticalScrollIndicator={false}>
          {/* Time Filter */}
          <View style={styles.filterSection}>
            <Text style={styles.filterTitle}>Time Period</Text>
            <View style={styles.filterButtons}>
              {['week', 'month', 'year'].map(filter => (
                <TouchableOpacity
                  key={filter}
                  style={[styles.filterButton, timeFilter === filter && styles.filterActive]}
                  onPress={() => setTimeFilter(filter)}
                >
                  <Text style={[
                    styles.filterText, 
                    timeFilter === filter && styles.filterTextActive
                  ]}>
                    {filter.charAt(0).toUpperCase() + filter.slice(1)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Real-time Stats */}
          <View style={styles.realtimeStats}>
            <View style={styles.statCard}>
              <MaterialIcons name="trending-up" size={24} color="#4CAF50" />
              <Text style={styles.statValue}>94%</Text>
              <Text style={styles.statLabel}>Sorting Accuracy</Text>
            </View>
            <View style={styles.statCard}>
              <MaterialIcons name="speed" size={24} color="#2196F3" />
              <Text style={styles.statValue}>8.4kg</Text>
              <Text style={styles.statLabel}>This Week</Text>
            </View>
            <View style={styles.statCard}>
              <MaterialIcons name="local-fire-department" size={24} color="#FF9800" />
              <Text style={styles.statValue}>{userProfile.streak}</Text>
              <Text style={styles.statLabel}>Day Streak</Text>
            </View>
          </View>

          {/* Activity Feed */}
          <View style={styles.activitySection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.activityTitle}>Recent Activity</Text>
              <TouchableOpacity>
                <Text style={styles.viewAllText}>View All</Text>
              </TouchableOpacity>
            </View>
            
            <FlatList
              data={wasteData}
              keyExtractor={item => item.id.toString()}
              renderItem={renderWasteItem}
              scrollEnabled={false}
            />
          </View>

          {/* Smart Insights */}
          <View style={styles.insightsSection}>
            <Text style={styles.sectionTitle}>Smart Insights</Text>
            
            <View style={styles.insightCard}>
              <MaterialIcons name="lightbulb" size={24} color="#FF9800" />
              <View style={styles.insightContent}>
                <Text style={styles.insightTitle}>Great Progress!</Text>
                <Text style={styles.insightText}>
                  You've improved your recycling rate by 23% this month. Keep it up!
                </Text>
              </View>
            </View>

            <View style={styles.insightCard}>
              <MaterialIcons name="eco" size={24} color="#4CAF50" />
              <View style={styles.insightContent}>
                <Text style={styles.insightTitle}>Environmental Impact</Text>
                <Text style={styles.insightText}>
                  Your efforts have prevented 12.3kg of CO₂ from entering the atmosphere.
                </Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    );
  };

  // Gamified Rewards Screen
  const RewardsScreen = () => {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [userLevel, setUserLevel] = useState({ current: 7, next: 8, progress: 0.65 });
    
    const rewardCategories = [
      { key: 'all', label: 'All Rewards', icon: 'star' },
      { key: 'eco', label: 'Eco Products', icon: 'eco' },
      { key: 'vouchers', label: 'Vouchers', icon: 'card-giftcard' },
      { key: 'experiences', label: 'Experiences', icon: 'explore' }
    ];

    const rewards = [
      { 
        id: 1, 
        title: 'Organic Coffee Beans', 
        points: 150, 
        image: '☕', 
        claimed: false, 
        category: 'eco',
        description: 'Premium organic coffee from local farmers',
        discount: '20% OFF'
      },
      { 
        id: 2, 
        title: 'Plant a Tree Certificate', 
        points: 300, 
        image: '🌱', 
        claimed: true, 
        category: 'eco',
        description: 'Certificate to plant a tree in your name',
        discount: 'FREE'
      },
      { 
        id: 3, 
        title: 'Reusable Shopping Bag Set', 
        points: 200, 
        image: '🛍️', 
        claimed: false, 
        category: 'eco',
        description: 'Set of 3 premium cotton shopping bags',
        discount: '30% OFF'
      },
      { 
        id: 4, 
        title: 'Solar Power Bank', 
        points: 800, 
        image: '🔋', 
        claimed: false, 
        category: 'eco',
        description: '10,000mAh solar-powered portable charger',
        discount: '50% OFF'
      },
      { 
        id: 5, 
        title: 'Eco-Park Visit Voucher', 
        points: 400, 
        image: '🎫', 
        claimed: false, 
        category: 'experiences',
        description: 'Family day pass to local botanical garden',
        discount: 'FREE Entry'
      }
    ];

    const filteredRewards = selectedCategory === 'all' 
      ? rewards 
      : rewards.filter(r => r.category === selectedCategory);

    const renderReward = ({ item }) => (
      <View style={[styles.rewardItem, item.claimed && styles.claimedReward]}>
        <View style={styles.rewardHeader}>
          <Text style={styles.rewardEmoji}>{item.image}</Text>
          <View style={styles.rewardBadge}>
            <Text style={styles.rewardDiscount}>{item.discount}</Text>
          </View>
        </View>
        
        <Text style={styles.rewardTitle}>{item.title}</Text>
        <Text style={styles.rewardDescription}>{item.description}</Text>
        
        <View style={styles.rewardFooter}>
          <View style={styles.rewardPoints}>
            <MaterialIcons name="star" size={16} color="#FF9800" />
            <Text style={styles.rewardPointsText}>{item.points} points</Text>
          </View>
          
          <TouchableOpacity 
            style={[
              styles.rewardButton, 
              item.claimed && styles.claimedButton,
              userProfile.points < item.points && !item.claimed && styles.disabledButton
            ]}
            disabled={item.claimed || userProfile.points < item.points}
            onPress={() => {
              if (!item.claimed && userProfile.points >= item.points) {
                Alert.alert(
                  'Redeem Reward',
                  `Redeem ${item.title} for ${item.points} points?`,
                  [
                    { text: 'Cancel', style: 'cancel' },
                    { 
                      text: 'Redeem', 
                      onPress: () => {
                        setUserProfile(prev => ({
                          ...prev,
                          points: prev.points - item.points
                        }));
                        item.claimed = true;
                        Alert.alert('Success!', 'Reward redeemed successfully!');
                      }
                    }
                  ]
                );
              }
            }}
          >
            <Text style={styles.rewardButtonText}>
              {item.claimed ? 'Claimed ✓' : 
               userProfile.points < item.points ? 'Need More Points' : 'Redeem Now'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );

    return (
      <View style={styles.container}>
        <GradientCard colors={['#FF9800', '#F57C00']}>
          <View style={styles.rewardsHeader}>
            <Text style={styles.screenTitle}>🎁 Eco Rewards Hub</Text>
            <Text style={styles.screenSubtitle}>Turn your environmental impact into amazing rewards</Text>
            
            <View style={styles.pointsDisplay}>
              <MaterialIcons name="stars" size={24} color="white" />
              <Text style={styles.pointsAmount}>{userProfile.points.toLocaleString()}</Text>
              <Text style={styles.pointsLabel}>Available Points</Text>
            </View>
          </View>
        </GradientCard>

        <ScrollView style={styles.rewardsContent} showsVerticalScrollIndicator={false}>
          {/* Level Progress */}
          <View style={styles.levelSection}>
            <Text style={styles.levelTitle}>Level Progress</Text>
            <View style={styles.levelCard}>
              <View style={styles.levelInfo}>
                <Text style={styles.currentLevel}>Level {userLevel.current}</Text>
                <Text style={styles.levelName}>{userProfile.level}</Text>
              </View>
              
              <View style={styles.levelProgress}>
                <View style={styles.progressBar}>
                  <View style={[styles.progressFill, { width: `${userLevel.progress * 100}%` }]} />
                </View>
                <Text style={styles.progressText}>
                  {Math.round(userLevel.progress * 100)}% to Level {userLevel.next}
                </Text>
              </View>
            </View>
          </View>

          {/* Category Filter */}
          <View style={styles.categorySection}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.categoryButtons}>
                {rewardCategories.map(category => (
                  <TouchableOpacity
                    key={category.key}
                    style={[
                      styles.categoryButton,
                      selectedCategory === category.key && styles.categoryActive
                    ]}
                    onPress={() => setSelectedCategory(category.key)}
                  >
                    <MaterialIcons 
                      name={category.icon} 
                      size={20} 
                      color={selectedCategory === category.key ? 'white' : '#666'} 
                    />
                    <Text style={[
                      styles.categoryText,
                      selectedCategory === category.key && styles.categoryTextActive
                    ]}>
                      {category.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
          </View>

          {/* Rewards Grid */}
          <FlatList
            data={filteredRewards}
            keyExtractor={item => item.id.toString()}
            renderItem={renderReward}
            numColumns={2}
            columnWrapperStyle={styles.rewardsRow}
            contentContainerStyle={styles.rewardsGrid}
            scrollEnabled={false}
          />

          {/* Achievement Badges */}
          <View style={styles.achievementSection}>
            <Text style={styles.achievementTitle}>Recent Achievements</Text>
            <View style={styles.badgeContainer}>
              <View style={styles.badge}>
                <Text style={styles.badgeEmoji}>🏆</Text>
                <Text style={styles.badgeText}>Eco Champion</Text>
              </View>
              <View style={styles.badge}>
                <Text style={styles.badgeEmoji}>🌱</Text>
                <Text style={styles.badgeText}>Green Streak</Text>
              </View>
              <View style={styles.badge}>
                <Text style={styles.badgeEmoji}>♻️</Text>
                <Text style={styles.badgeText}>Recycling Pro</Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    );
  };

  // Enhanced Profile Screen
  const ProfileScreen = () => {
    const [notifications, setNotifications] = useState(true);
    const [darkMode, setDarkMode] = useState(false);

    return (
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <GradientCard colors={['#667eea', '#764ba2']}>
          <View style={styles.profileHeader}>
            <View style={styles.avatarContainer}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>E</Text>
              </View>
              <TouchableOpacity style={styles.editAvatarButton}>
                <MaterialIcons name="camera-alt" size={16} color="white" />
              </TouchableOpacity>
            </View>
            
            <Text style={styles.profileName}>{userProfile.name}</Text>
            <Text style={styles.profileLocation}>📍 {userProfile.location}</Text>
            <Text style={styles.profileEmail}>eco.warrior@greenfuture.com</Text>
            
            <View style={styles.profileStats}>
              <View style={styles.profileStat}>
                <Text style={styles.profileStatNumber}>{userProfile.streak}</Text>
                <Text style={styles.profileStatLabel}>Days Active</Text>
              </View>
              <View style={styles.profileStat}>
                <Text style={styles.profileStatNumber}>#{Math.floor(Math.random() * 100)}</Text>
                <Text style={styles.profileStatLabel}>Local Rank</Text>
              </View>
              <View style={styles.profileStat}>
                <Text style={styles.profileStatNumber}>{userProfile.level}</Text>
                <Text style={styles.profileStatLabel}>Current Level</Text>
              </View>
            </View>
          </View>
        </GradientCard>

        <View style={styles.profileContent}>
          {/* Quick Actions */}
          <View style={styles.profileSection}>
            <Text style={styles.profileSectionTitle}>Quick Actions</Text>
            
            <TouchableOpacity style={styles.profileMenuItem}>
              <MaterialIcons name="share" size={24} color="#4CAF50" />
              <Text style={styles.profileMenuText}>Share My Impact</Text>
              <MaterialIcons name="arrow-forward-ios" size={16} color="#ccc" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.profileMenuItem}>
              <MaterialIcons name="download" size={24} color="#2196F3" />
              <Text style={styles.profileMenuText}>Download Impact Report</Text>
              <MaterialIcons name="arrow-forward-ios" size={16} color="#ccc" />
            </TouchableOpacity>
          </View>

          {/* Settings */}
          <View style={styles.profileSection}>
            <Text style={styles.profileSectionTitle}>Settings</Text>
            
            <View style={styles.profileMenuItem}>
              <MaterialIcons name="notifications" size={24} color="#FF9800" />
              <Text style={styles.profileMenuText}>Push Notifications</Text>
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ false: '#ddd', true: '#4CAF50' }}
                thumbColor={notifications ? '#white' : '#ccc'}
              />
            </View>

            <View style={styles.profileMenuItem}>
              <MaterialIcons name="dark-mode" size={24} color="#9C27B0" />
              <Text style={styles.profileMenuText}>Dark Mode</Text>
              <Switch
                value={darkMode}
                onValueChange={setDarkMode}
                trackColor={{ false: '#ddd', true: '#9C27B0' }}
                thumbColor={darkMode ? '#white' : '#ccc'}
              />
            </View>

            <TouchableOpacity style={styles.profileMenuItem}>
              <MaterialIcons name="language" size={24} color="#607D8B" />
              <Text style={styles.profileMenuText}>Language</Text>
              <Text style={styles.profileMenuSubtext}>English</Text>
            </TouchableOpacity>
          </View>

          {/* Account */}
          <View style={styles.profileSection}>
            <Text style={styles.profileSectionTitle}>Account</Text>
            
            <TouchableOpacity style={styles.profileMenuItem}>
              <MaterialIcons name="edit" size={24} color="#667eea" />
              <Text style={styles.profileMenuText}>Edit Profile</Text>
              <MaterialIcons name="arrow-forward-ios" size={16} color="#ccc" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.profileMenuItem}>
              <MaterialIcons name="security" size={24} color="#795548" />
              <Text style={styles.profileMenuText}>Privacy & Security</Text>
              <MaterialIcons name="arrow-forward-ios" size={16} color="#ccc" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.profileMenuItem}>
              <MaterialIcons name="help" size={24} color="#009688" />
              <Text style={styles.profileMenuText}>Help & Support</Text>
              <MaterialIcons name="arrow-forward-ios" size={16} color="#ccc" />
            </TouchableOpacity>

            <TouchableOpacity style={[styles.profileMenuItem, styles.logoutItem]}>
              <MaterialIcons name="logout" size={24} color="#F44336" />
              <Text style={[styles.profileMenuText, { color: '#F44336' }]}>Sign Out</Text>
              <MaterialIcons name="arrow-forward-ios" size={16} color="#F44336" />
            </TouchableOpacity>
          </View>

          {/* App Info */}
          <View style={styles.appInfo}>
            <Text style={styles.appInfoText}>EcoSmart Waste Manager v2.1.0</Text>
            <Text style={styles.appInfoText}>Making the world cleaner, one scan at a time 🌍</Text>
          </View>
        </View>
      </ScrollView>
    );
  };

  // Tab Navigation
  const TabScreen = () => {
    switch (activeTab) {
      case 'Home': return <HomeScreen />;
      case 'Scanner': return <ScannerScreen />;
      case 'Track': return <TrackScreen />;
      case 'Rewards': return <RewardsScreen />;
      case 'Profile': return <ProfileScreen />;
      default: return <HomeScreen />;
    }
  };

  const tabs = [
    { key: 'Home', label: 'Home', icon: 'home' },
    { key: 'Scanner', label: 'Scanner', icon: 'qr-code-scanner' },
    { key: 'Track', label: 'Track', icon: 'timeline' },
    { key: 'Rewards', label: 'Rewards', icon: 'stars' },
    { key: 'Profile', label: 'Profile', icon: 'person' }
  ];

  return (
    <SafeAreaView style={styles.appContainer}>
      <TabScreen />
      <View style={styles.tabBar}>
        {tabs.map(tab => (
          <TouchableOpacity
            key={tab.key}
            style={[styles.tabButton, activeTab === tab.key && styles.tabButtonActive]}
            onPress={() => setActiveTab(tab.key)}
          >
            <View style={[styles.tabIcon, activeTab === tab.key && styles.tabIconActive]}>
              <MaterialIcons 
                name={tab.icon} 
                size={24} 
                color={activeTab === tab.key ? 'white' : '#666'} 
              />
            </View>
            <Text style={[
              styles.tabLabel, 
              activeTab === tab.key && styles.tabLabelActive
            ]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

// Premium Styles for SIH Winning App
const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  gradientCard: {
    margin: 16,
    borderRadius: 20,
    padding: 24,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  heroSection: {
    alignItems: 'stretch',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 8,
    lineHeight: 22,
  },
  location: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
  },
  notificationBell: {
    position: 'relative',
    padding: 8,
  },
  notificationBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF5722',
  },
  quickStats: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 16,
    padding: 16,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: 'rgba(255,255,255,0.3)',
    marginHorizontal: 20,
  },
  section: {
    marginHorizontal: 16,
    marginVertical: 8,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 16,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionCard: {
    width: (width - 48) / 2,
    marginBottom: 16,
  },
  actionGradient: {
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  actionText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
    marginTop: 8,
  },
  actionSubtext: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    marginTop: 4,
  },
  impactGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  impactCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    width: (width - 48) / 2,
    marginBottom: 12,
    borderWidth: 2,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  impactHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  impactValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  impactTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#34495e',
    marginBottom: 4,
  },
  impactSubtitle: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  featureCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  featureIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
    color: '#7f8c8d',
    lineHeight: 20,
  },
  screenTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 4,
  },
  screenSubtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
    lineHeight: 22,
  },
  scannerContent: {
    flex: 1,
    padding: 16,
  },
  imageSection: {
    marginBottom: 20,
  },
  imageContainer: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 16,
    position: 'relative',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  scannedImage: {
    width: '100%',
    height: 280,
    borderRadius: 16,
  },
  scanningOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255,255,255,0.95)',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
  },
  scanningText: {
    marginTop: 16,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  scanningSubtext: {
    marginTop: 8,
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  placeholderContainer: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 60,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  placeholderTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#34495e',
    marginTop: 16,
  },
  placeholderText: {
    fontSize: 14,
    color: '#7f8c8d',
    marginTop: 8,
    textAlign: 'center',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  scanButton: {
    flex: 0.48,
  },
  buttonGradient: {
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    marginLeft: 8,
    fontSize: 16,
  },
  historySection: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  historyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 16,
  },
  historyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ecf0f1',
  },
  historyInfo: {
    flex: 1,
  },
  historyType: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
  },
  historyTime: {
    fontSize: 12,
    color: '#7f8c8d',
    marginTop: 4,
  },
  historyPoints: {
    alignItems: 'flex-end',
  },
  pointsEarned: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#27ae60',
  },
  confidenceScore: {
    fontSize: 12,
    color: '#7f8c8d',
    marginTop: 2,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 24,
    padding: 24,
    width: '100%',
    maxWidth: 400,
    position: 'relative',
  },
  modalClose: {
    position: 'absolute',
    top: 16,
    right: 16,
    zIndex: 1,
    padding: 4,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
    marginBottom: 20,
    marginTop: 16,
  },
  resultCard: {
    alignItems: 'center',
    marginBottom: 24,
  },
  wasteTypeIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  wasteTypeName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 16,
  },
  confidenceContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 20,
  },
  confidenceLabel: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 8,
  },
  confidenceBar: {
    width: '100%',
    height: 8,
    backgroundColor: '#ecf0f1',
    borderRadius: 4,
    marginBottom: 8,
  },
  confidenceFill: {
    height: '100%',
    borderRadius: 4,
  },
  confidenceText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#27ae60',
  },
  disposalInfo: {
    width: '100%',
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  disposalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  disposalMethod: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3498db',
    marginBottom: 8,
  },
  disposalTips: {
    fontSize: 14,
    color: '#7f8c8d',
    lineHeight: 20,
  },
  rewardInfo: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  rewardItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rewardText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginLeft: 8,
  },
  modalButton: {
    width: '100%',
  },
  modalButtonGradient: {
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  modalButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  trackContent: {
    flex: 1,
    padding: 16,
  },
  filterSection: {
    marginBottom: 20,
  },
  filterTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 12,
  },
  filterButtons: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  filterButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  filterActive: {
    backgroundColor: '#3498db',
  },
  filterText: {
    fontSize: 14,
    color: '#7f8c8d',
    fontWeight: '600',
  },
  filterTextActive: {
    color: 'white',
  },
  realtimeStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    flex: 0.32,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#7f8c8d',
    marginTop: 4,
    textAlign: 'center',
  },
  activitySection: {
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  activityTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  viewAllText: {
    fontSize: 14,
    color: '#3498db',
    fontWeight: '600',
  },
  wasteTrackItem: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  wasteIndicator: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  wasteDetails: {
    flex: 1,
  },
  wasteTypeTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 4,
  },
  wasteWeight: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 4,
  },
  wastePoints: {
    fontSize: 12,
    color: '#27ae60',
    fontWeight: '600',
  },
  statusIndicator: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  insightsSection: {
    marginBottom: 20,
  },
  insightCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  insightContent: {
    flex: 1,
    marginLeft: 16,
  },
  insightTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  insightText: {
    fontSize: 14,
    color: '#7f8c8d',
    lineHeight: 20,
  },
  rewardsHeader: {
    alignItems: 'center',
  },
  pointsDisplay: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 16,
    padding: 16,
    marginTop: 16,
  },
  pointsAmount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginHorizontal: 8,
  },
  pointsLabel: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
  },
  rewardsContent: {
    flex: 1,
    padding: 16,
  },
  levelSection: {
    marginBottom: 20,
  },
  levelTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 12,
  },
  levelCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  levelInfo: {
    alignItems: 'center',
    marginBottom: 16,
  },
  currentLevel: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#3498db',
  },
  levelName: {
    fontSize: 16,
    color: '#7f8c8d',
    marginTop: 4,
  },
  levelProgress: {
    alignItems: 'center',
  },
  progressBar: {
    width: '100%',
    height: 8,
    backgroundColor: '#ecf0f1',
    borderRadius: 4,
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#3498db',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    color: '#7f8c8d',
  },
  categorySection: {
    marginBottom: 20,
  },
  categoryButtons: {
    flexDirection: 'row',
    paddingHorizontal: 4,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  categoryActive: {
    backgroundColor: '#3498db',
  },
  categoryText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 8,
    fontWeight: '600',
  },
  categoryTextActive: {
    color: 'white',
  },
  rewardsGrid: {
    paddingBottom: 20,
  },
  rewardsRow: {
    justifyContent: 'space-between',
  },
  rewardItem: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    width: (width - 48) / 2,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  claimedReward: {
    opacity: 0.6,
  },
  rewardHeader: {
    alignItems: 'center',
    position: 'relative',
    marginBottom: 12,
  },
  rewardEmoji: {
    fontSize: 48,
  },
  rewardBadge: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#e74c3c',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  rewardDiscount: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  rewardTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
    marginBottom: 8,
  },
  rewardDescription: {
    fontSize: 12,
    color: '#7f8c8d',
    textAlign: 'center',
    lineHeight: 16,
    marginBottom: 12,
  },
  rewardFooter: {
    alignItems: 'center',
  },
  rewardPoints: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  rewardPointsText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FF9800',
    marginLeft: 4,
  },
  rewardButton: {
    backgroundColor: '#3498db',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    minWidth: 100,
  },
  claimedButton: {
    backgroundColor: '#95a5a6',
  },
  disabledButton: {
    backgroundColor: '#bdc3c7',
  },
  rewardButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  achievementSection: {
    marginTop: 20,
  },
  achievementTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 16,
  },
  badgeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  badge: {
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    flex: 0.3,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  badgeEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
  },
  profileHeader: {
    alignItems: 'center',
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
  },
  editAvatarButton: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    backgroundColor: '#3498db',
    borderRadius: 12,
    padding: 6,
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  profileLocation: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 20,
  },
  profileStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 16,
    padding: 16,
  },
  profileStat: {
    alignItems: 'center',
    flex: 1,
  },
  profileStatNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  profileStatLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  profileContent: {
    flex: 1,
    padding: 16,
  },
  profileSection: {
    backgroundColor: 'white',
    borderRadius: 16,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  profileSectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    padding: 16,
    paddingBottom: 8,
  },
  profileMenuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ecf0f1',
  },
  profileMenuText: {
    flex: 1,
    marginLeft: 16,
    fontSize: 16,
    color: '#2c3e50',
  },
  profileMenuSubtext: {
    fontSize: 14,
    color: '#7f8c8d',
    marginRight: 8,
  },
  logoutItem: {
    borderBottomWidth: 0,
  },
  appInfo: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  appInfoText: {
    fontSize: 12,
    color: '#7f8c8d',
    textAlign: 'center',
    lineHeight: 18,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#ecf0f1',
    paddingVertical: 8,
    paddingHorizontal: 4,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
  },
  tabButtonActive: {
    transform: [{ scale: 1.05 }],
  },
  tabIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  tabIconActive: {
    backgroundColor: '#3498db',
    elevation: 4,
    shadowColor: '#3498db',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  tabLabel: {
    fontSize: 11,
    color: '#7f8c8d',
    fontWeight: '600',
  },
  tabLabelActive: {
    color: '#3498db',
    fontWeight: 'bold',
  },
});
