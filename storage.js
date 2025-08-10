// User management
export const saveUser = (user) => {
  try {
    localStorage.setItem('user', JSON.stringify(user));
  } catch (error) {
    console.error('Error saving user:', error);
  }
};

export const getUser = () => {
  try {
    return JSON.parse(localStorage.getItem('user'));
  } catch (error) {
    console.error('Error getting user:', error);
    return null;
  }
};

// Donation history
export const saveDonation = (donation) => {
  try {
    const donations = JSON.parse(localStorage.getItem('donations')) || [];
    donations.push(donation);
    localStorage.setItem('donations', JSON.stringify(donations));
  } catch (error) {
    console.error('Error saving donation:', error);
  }
};

export const getDonations = () => {
  try {
    return JSON.parse(localStorage.getItem('donations')) || [];
  } catch (error) {
    console.error('Error getting donations:', error);
    return [];
  }
};

// Update donation status
export const updateDonationStatus = (donationId, newStatus) => {
  try {
    const donations = getDonations();
    const updatedDonations = donations.map(donation => 
      donation.id === donationId 
        ? { ...donation, status: newStatus }
        : donation
    );
    localStorage.setItem('donations', JSON.stringify(updatedDonations));
    return true;
  } catch (error) {
    console.error('Error updating donation status:', error);
    return false;
  }
};

// Update donation pickup method
export const updateDonationPickupMethod = (donationId, newPickupMethod) => {
  try {
    const donations = getDonations();
    const updatedDonations = donations.map(donation => 
      donation.id === donationId 
        ? { ...donation, pickupMethod: newPickupMethod }
        : donation
    );
    localStorage.setItem('donations', JSON.stringify(updatedDonations));
    return true;
  } catch (error) {
    console.error('Error updating pickup method:', error);
    return false;
  }
};

// Get active donations (pending or accepted)
export const getActiveDonations = () => {
  try {
    const donations = getDonations();
    return donations.filter(donation => 
      donation.status === 'pending' || donation.status === 'accepted'
    );
  } catch (error) {
    console.error('Error getting active donations:', error);
    return [];
  }
};

// Get donations by status
export const getDonationsByStatus = (status) => {
  try {
    const donations = getDonations();
    return donations.filter(donation => donation.status === status);
  } catch (error) {
    console.error('Error getting donations by status:', error);
    return [];
  }
};
