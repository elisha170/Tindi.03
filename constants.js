export const CHECKLIST_ITEMS = [
  { 
    key: 'fresh', 
    label: 'The food was made or bought today.' 
  },
  { 
    key: 'stored', 
    label: 'It has been stored hygienically' 
  },
  { 
    key: 'untouched', 
    label: "It hasn't been previously served" 
  },
  { 
    key: 'notSpoiled', 
    label: "It's fresh and hasn't spoiled or expired." 
  },
  { 
    key: 'decentPortion', 
    label: "It's a reasonably sized portion of food." 
  }
];

export const PICKUP_OPTIONS = [
  { 
    value: 'doorstep', 
    label: "I'll hand it over at my doorstep." 
  },
  { 
    value: 'gate', 
    label: "I'll leave it at the front gate or equivalent." 
  }
];

export const DONATION_STATUS = {
  PENDING: 'pending',
  ACCEPTED: 'accepted',
  COLLECTED: 'collected',
  CANCELLED: 'cancelled'
};

export const APP_COLORS = {
  PRIMARY: '#6F4E37',      
  SECONDARY: '#8B7D6B',    
  BACKGROUND: '#FFFFF0',   
  SUCCESS: '#1d7a36',      
  WARNING: '#FF9800',      
  ERROR: '#61202d',        
  TEXT_DARK: '#2C2C2C',    
  TEXT_LIGHT: '#666666',  
  BORDER: '#E0E0E0'        
};

//timing- can be changed in backend
export const APP_CONFIG = {
  PICKUP_TIME: '2:00 PM - 4:00 PM',    
};