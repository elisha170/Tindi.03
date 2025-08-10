
import React, { useState, useEffect } from 'react';
import { View, Text, Pressable, Alert, ScrollView } from 'react-native-web';
import { saveDonation, getDonations } from '../utils/storage';
import styles from '../utils/styles';
import { CHECKLIST_ITEMS, PICKUP_OPTIONS, APP_CONFIG } from '../utils/constants';

// Donation tracking component
function DonationTracker({ onEditPickup, refreshKey }) {
  const [recentDonations, setRecentDonations] = useState([]);

  const loadRecentDonations = () => {
    try {
      const donations = getDonations();
      // Show only the most recent donation that's still pending or accepted
      const activeDonations = donations.filter(d => 
        d.status === 'pending' || d.status === 'accepted'
      ).slice(-1); // Get the most recent one
      setRecentDonations(activeDonations);
    } catch (error) {
      console.error('Error loading donations:', error);
      setRecentDonations([]);
    }
  };

  useEffect(() => {
    loadRecentDonations();
  }, [refreshKey]); // Re-run when refreshKey changes

  const handleCancelDonation = (donationId) => {
    Alert.alert(
      'Cancel Donation',
      'Are you sure you want to cancel this donation?',
      [
        { text: 'No', style: 'cancel' },
        { 
          text: 'Yes, Cancel', 
          style: 'destructive',
          onPress: () => {
            try {
              // Update donation status to cancelled
              updateDonationStatus(donationId, 'cancelled');
             
              // Refresh the list
              loadRecentDonations();
            } catch (error) {
              console.error('Error canceling donation:', error);
              Alert.alert('Error', 'Failed to cancel donation');
            }
          }
        }
      ]
    );
  };

  if (recentDonations.length === 0) {
    return null; // Don't show anything if no active donations
  }

  return (
    <View style={styles.donationTracker}>
      <Text style={styles.trackerTitle}>Your Recent Donation</Text>
      
      {recentDonations.map(donation => {
        const donationDate = new Date(donation.date);
        const pickupOption = PICKUP_OPTIONS.find(opt => opt.value === donation.pickupMethod);
        
        return (
          <View key={donation.id} style={styles.trackerCard}>
            <View style={styles.trackerHeader}>
              <Text style={styles.trackerDate}>
                Date: {donationDate.toLocaleDateString()}
              </Text>
              <View style={[
                styles.statusBadge,
                donation.status === 'pending' && styles.statusPending,
                donation.status === 'accepted' && styles.statusAccepted
              ]}>
                <Text style={styles.statusText}>
                  {donation.status.charAt(0).toUpperCase() + donation.status.slice(1)}
                </Text>
              </View>
            </View>
            
            <Text style={styles.trackerInfo}>
              Your donation will be collected around {APP_CONFIG.PICKUP_TIME}
            </Text>
            
            <View style={styles.pickupSection}>
              <Text style={styles.pickupLabel}>Pickup Method:</Text>
              <View style={styles.pickupMethodRow}>
                <Text style={styles.pickupMethod}>
                  {pickupOption ? pickupOption.label : 'Not specified'}
                </Text>
                <Pressable 
                  style={styles.editButton}
                  onPress={() => onEditPickup(donation.id, donation.pickupMethod)}
                >
                  <Text style={styles.editButtonText}>Edit</Text>
                </Pressable>
              </View>
            </View>
            
            <Pressable 
              style={styles.cancelButton}
              onPress={() => handleCancelDonation(donation.id)}
            >
              <Text style={styles.cancelButtonText}>Cancel Donation</Text>
            </Pressable>
          </View>
        );
      })}
    </View>
  );
}
  
// Thank you screen component
function ThankYouScreen({ onReset }) {
  return (
    <View style={[styles.container, styles.centerContent]}>
      <Text style={styles.thankYouTitle}>Thank You!</Text>
      <Text style={styles.thankYouMessage}>
        Your food donation has been submitted successfully.
      </Text>
      <Pressable style={styles.primaryButton} onPress={onReset}>
        <Text style={styles.buttonText}>Donate Again</Text>
      </Pressable>
    </View>
  );
}

// Main checklist component
function DonationChecklist({ onSubmit, onBack }) {
  const [checks, setChecks] = useState(
    CHECKLIST_ITEMS.reduce((acc, item) => ({ ...acc, [item.key]: false }), {})
  );
  const [pickupMethod, setPickupMethod] = useState(null);

  const handleCheckChange = (key) => {
    setChecks(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleSubmit = () => {
    const allChecked = Object.values(checks).every(Boolean);
    
    if (!allChecked) {
      Alert.alert('Please complete all food safety checks');
      return;
    }
    if (!pickupMethod) {
      Alert.alert('Please select a pickup method');
      return;
    }
    
    onSubmit({
      foodSafety: checks,
      pickupMethod,
      timestamp: new Date().toISOString()
    });
  };

  const allChecked = Object.values(checks).every(Boolean);
  const canSubmit = allChecked && pickupMethod;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.pageTitle}>
        Before you proceed:
        To ensure your food donation reaches someone safely and hygienically, please review the checklist below. 
</Text>


      {/* FOOD SAFETY SECTION */}
      
      {CHECKLIST_ITEMS.map(item => (
        <Pressable 
          key={item.key} 
          style={[
            styles.checkItem,
            checks[item.key] && styles.checkItemSelected
          ]}
          onPress={() => handleCheckChange(item.key)}
        >
          <View style={[
            styles.checkbox,
            checks[item.key] && styles.checkboxSelected
          ]}>
            {checks[item.key] && <Text style={styles.checkmark}>✓</Text>}
          </View>
          <Text style={[
            styles.checkLabel,
            checks[item.key] && styles.checkLabelSelected
          ]}>
            {item.label}
          </Text>
        </Pressable>
      ))}

      {/* PICKUP METHOD SECTION */}
      <Text style={styles.sectionTitle}>Collection Method</Text>
      <Text style={styles.sectionSubtitle}>
        Your food will be collected at around {APP_CONFIG.PICKUP_TIME}.{"\n"}
        How would you like the food to be collected?
      </Text>
      
      {PICKUP_OPTIONS.map(option => (
        <Pressable 
          key={option.value} 
          style={[
            styles.radioItem,
            pickupMethod === option.value && styles.radioItemSelected
          ]}
          onPress={() => setPickupMethod(option.value)}
        >
          <View style={[
            styles.radio,
            pickupMethod === option.value && styles.radioSelected
          ]}>
            {pickupMethod === option.value && <View style={styles.radioDot} />}
          </View>
          <Text style={[
            styles.radioLabel,
            pickupMethod === option.value && styles.radioLabelSelected
          ]}>
            {option.label}
          </Text>
        </Pressable>
      ))}

      {/* ACTION BUTTONS */}
      <View style={styles.buttonContainer}>
        <Pressable style={styles.secondaryButton} onPress={onBack}>
          <Text style={styles.secondaryButtonText}>Back</Text>
        </Pressable>
        
        <Pressable
          style={[
            styles.primaryButton,
            !canSubmit && styles.disabledButton
          ]}
          onPress={handleSubmit}
          disabled={!canSubmit}
        >
          <Text style={[
            styles.buttonText,
            !canSubmit && styles.disabledButtonText
          ]}>
            Submit Donation
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

// Main donate screen component
export default function DonateScreen() {
  const [currentStep, setCurrentStep] = useState('donate'); // 'donate', 'checklist', 'thanks'

  const handleDonatePress = () => {
    setCurrentStep('checklist');
  };

  const handleChecklistSubmit = (donationData) => {
    // Save donation to storage
    const donation = {
      id: Date.now().toString(),
      ...donationData,
      status: 'pending',
      date: new Date().toISOString()
    };
    
    saveDonation(donation);
    setCurrentStep('thanks');
  };

  const handleReset = () => {
    setCurrentStep('donate');
  };

  // Render different screens based on current step
  switch (currentStep) {
    case 'checklist':
      return (
        <DonationChecklist 
          onSubmit={handleChecklistSubmit}
          onBack={() => setCurrentStep('donate')}
        />
      );
      
    case 'thanks':
      return <ThankYouScreen onReset={handleReset} />;
      
    default:
      return (
        <View style={[styles.container, styles.centerContent]}>
          <Text style={styles.welcomeTitle}>Tindi</Text>
          <Text style={styles.welcomeMessage}>
                     From your plate to someones day
  Help reduce food waste by sharing your extra food with those who need it most.
          </Text>
          
          <View style={styles.donateCard}>
            <Text style={styles.donateCardTitle}>Want to donate food?</Text>
            <Text style={styles.donateCardMessage}>
              Tap below to start the donation process. We'll guide you through 
              a quick safety checklist to ensure your food can be safely shared.
            </Text>
            
            <Pressable style={styles.donateButton} onPress={handleDonatePress}>
              <Text style={styles.donateButtonText}>Donate Food</Text>
            </Pressable>
          </View>          
        </View>
      );
  }
}
