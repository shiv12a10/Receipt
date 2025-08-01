import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  IconButton,
  AppBar,
  Toolbar,
  Collapse,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ShareIcon from '@mui/icons-material/Share';
import DeleteIcon from '@mui/icons-material/Delete';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import EditIcon from '@mui/icons-material/Edit';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import RefreshIcon from '@mui/icons-material/Refresh';
type PolicyDetailsData = {
  policyNumber: string;
  age: number;
  dobOnRecord: string;
  planTermPPT: string;
  sumAssured: number;
  premiumBasicGST: string;
  totalPremiumPaid: number;
  revivalLateFee: string;
  riskCoverNormal: number;
  riskCoverAccidental: number;
  maturityDate: string;
  maturityAmount: number;
  premiumPaidTill: number;
  serviceBranch: string;
  neftRegistered: string;
  nachRegistered: string;
  nomineeName: string;
  nomineeRelation: string;
  paymentMode: string;
  doc: string;
  fup: string;
  prEndDate: string;
  agcode: string;
  policyType: string;
  policyStatus: string;
};

type PolicyHolder = {
  name: string;
  family: string;
  person: string;
  phone: string;
  email: string;
  dob: string;
  age: string;
  address: string;
};

const mockPolicyHolder: PolicyHolder = {
  name: 'ADHRANI',
  family: 'P5390',
  person: '0001',
  phone: '7991855356',
  email: 'N/A',
  dob: '01/01/1973',
  age: '52',
  address: 'Baulia No 4, Baulia, Kushinagar, Captainganj, Uttar Pradesh, 274301'
};

const mockPolicyDetails: PolicyDetailsData = {
  policyNumber: '237006985',
  age: 52,
  dobOnRecord: '01/01/1973',
  planTermPPT: '917/01/15',
  sumAssured: 200000,
  premiumBasicGST: '₹ 200000 (₹ 3200 + ₹ 940)',
  totalPremiumPaid: 208575,
  revivalLateFee: 'N/A',
  riskCoverNormal: 244000,
  riskCoverAccidental: 444000,
  paymentMode: 'Single',
  doc: '02/03/2025',
  fup: '02/03/2026',
  prEndDate: '02/03/2026',
  agcode: '00483298',
  policyType: 'Normal Policy',
  policyStatus: 'In Force',
  maturityDate: '02/03/2026',
  maturityAmount: 258126,
  premiumPaidTill: 200000,
  serviceBranch: '29B',
  neftRegistered: 'N/A',
  nachRegistered: 'N/A',
  nomineeName: 'N/A',
  nomineeRelation: 'N/A'
};

const DetailRow: React.FC<{ label: string; value: string | number; underline?: boolean }> = ({ label, value, underline }) => (
  <Box sx={{ display: 'flex', justifyContent: 'space-between', py: 0.5 }}>
    <Typography variant="body2" sx={{ color: '#666', fontSize: '13px', fontWeight: 400 }}>{label}</Typography>
    <Typography variant="body2" sx={{
      color: '#000',
      fontSize: '13px',
      fontWeight: 600,
      textDecoration: underline ? 'underline' : 'none',
      textDecorationColor: underline ? '#e31837' : 'transparent',
      textUnderlineOffset: '2px'
    }}>{value}</Typography>
  </Box>
);

const PolicyDetails: React.FC = () => {
  const [expandedSections, setExpandedSections] = useState({
    maturity: false,
    neftNach: false,
    nominee: false
  });

  const handleSectionToggle = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };
  return (
    <Box sx={{ bgcolor: '#f5f5f5', minHeight: '100vh', pb: 8 }}>
      {/* Status Bar */}

      <AppBar position="fixed" sx={{ bgcolor: '#e31837', boxShadow: 'none', top: 0 }}>
        <Toolbar sx={{ minHeight: '56px' }}>
          <IconButton edge="start" color="inherit" sx={{ mr: 2 }}>
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1, fontSize: '20px' }}>
            Policy Details
          </Typography>
          <IconButton color="inherit">
            <EditIcon />
          </IconButton>
          <IconButton color="inherit">
            <DeleteIcon />
          </IconButton>
          <IconButton color="inherit" edge="end">
            <MoreVertIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Box sx={{ mt: 10, p: 2 }}>
        <Paper sx={{ p: 2, mb: 1, borderRadius: 1, boxShadow: '0 1px 3px rgba(0,0,0,0.12)' }}>
          <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 1 }}>
            <Box sx={{ width: 60, height: 60, borderRadius: '50%', mr: 2, bgcolor: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="40" height="40" viewBox="0 0 24 24">
                <path fill="#999" d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
              </svg>
            </Box>
            <Box>
              <Typography 
                variant="h6" 
                sx={{ 
                  fontSize: '15px', 
                  color: '#2196f3', 
                  fontWeight: 600,
                  mb: 0.5,
                  textDecoration: 'underline',
                  textUnderlineOffset: '2px'
                }}
              >
                {mockPolicyHolder.name}
              </Typography>
              <Typography variant="body2" sx={{ color: '#666', fontSize: '13px', mb: 0.5 }}>
                Family: {mockPolicyHolder.family} | Person: {mockPolicyHolder.person}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
                <PhoneIcon sx={{ fontSize: 14, color: '#666', mr: 0.5 }} />
                <Typography variant="body2" sx={{ 
                  color: '#e31837', 
                  fontSize: '13px',
                  textDecoration: 'underline',
                  textUnderlineOffset: '2px',
                  fontWeight: 600
                }}>
                  {mockPolicyHolder.phone}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
                <EmailIcon sx={{ fontSize: 14, color: '#666', mr: 0.5 }} />
                <Typography variant="body2" sx={{ color: '#666', fontSize: '13px' }}>
                  {mockPolicyHolder.email}
                </Typography>
              </Box>
              <Typography variant="body2" sx={{ color: '#666', fontSize: '13px', mt: 0.5 }}>
                DOB: {mockPolicyHolder.dob} | Age: {mockPolicyHolder.age}
              </Typography>
              <Typography variant="body2" sx={{ color: '#666', fontSize: '13px', mt: 0.5 }}>
                Address: {mockPolicyHolder.address}
              </Typography>
            </Box>
          </Box>
        </Paper>

        <Paper sx={{ p: 2, mb: 1, borderRadius: 1, boxShadow: '0 1px 3px rgba(0,0,0,0.12)' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h6" sx={{ color: '#e31837', fontSize: '15px', fontWeight: 600 }}>POLICY DETAILS</Typography>
            <IconButton sx={{ color: '#e31837' }}>
              <RefreshIcon />
            </IconButton>
          </Box>
          <DetailRow label="Policy Number" value={mockPolicyDetails.policyNumber} />
          <DetailRow label="Age" value={mockPolicyDetails.age} />
          <DetailRow label="DOB (On Record)" value={mockPolicyDetails.dobOnRecord} />
          <DetailRow label="Plan/Term/PPT" value={mockPolicyDetails.planTermPPT}  />
          <DetailRow label="Sum Assured" value={`₹ ${mockPolicyDetails.sumAssured.toLocaleString()}`} />
          <DetailRow label="Prm. (Basic+GST)" value={mockPolicyDetails.premiumBasicGST} />
          <DetailRow label="Total Premium Paid" value={`₹ ${mockPolicyDetails.totalPremiumPaid.toLocaleString()}`} />
          <DetailRow label="Revival (Late Fee)" value={mockPolicyDetails.revivalLateFee} />
          <DetailRow label="Risk Cover (Normal)" value={`₹ ${mockPolicyDetails.riskCoverNormal.toLocaleString()}`} />
          <DetailRow label="Risk Cover (Accidental)" value={`₹ ${mockPolicyDetails.riskCoverAccidental.toLocaleString()}`} />
          <DetailRow label="Payment Mode" value={mockPolicyDetails.paymentMode} />
          <DetailRow label="DOC" value={mockPolicyDetails.doc} />
          <DetailRow label="FUP" value={mockPolicyDetails.fup} />
          <DetailRow label="Pr. End Date" value={mockPolicyDetails.prEndDate} />
          <DetailRow label="AGCODE" value={mockPolicyDetails.agcode} />
          <DetailRow label="Policy Type" value={mockPolicyDetails.policyType} />
          <DetailRow label="Policy Status" value={mockPolicyDetails.policyStatus} />
          
        </Paper>

        <Paper sx={{ p: 2, mb: 1, borderRadius: 1, boxShadow: '0 1px 3px rgba(0,0,0,0.12)' }}>
          <Box 
            onClick={() => handleSectionToggle('maturity')} 
            sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              cursor: 'pointer'
            }}
          >
            <Typography variant="h6" sx={{ color: '#e31837', fontSize: '15px', fontWeight: 600 }}>
              MATURITY DETAILS
            </Typography>
            {expandedSections.maturity ? <KeyboardArrowUpIcon sx={{ color: '#666' }} /> : <KeyboardArrowDownIcon sx={{ color: '#666' }} />}
          </Box>
          <Collapse in={expandedSections.maturity} timeout="auto">
            <Box sx={{ mt: 2 }}>
              <DetailRow label="Maturity Date" value={mockPolicyDetails.maturityDate} />
              <DetailRow label="Maturity Amount" value={`₹ ${mockPolicyDetails.maturityAmount.toLocaleString()}`} />
              <DetailRow label="Premium Paid Till" value={`₹ ${mockPolicyDetails.premiumPaidTill.toLocaleString()}`} />
            </Box>
          </Collapse>
        </Paper>

        <Paper sx={{ p: 2, mb: 1, borderRadius: 1, boxShadow: '0 1px 3px rgba(0,0,0,0.12)' }}>
          <Box 
            onClick={() => handleSectionToggle('neftNach')} 
            sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              cursor: 'pointer'
            }}
          >
            <Typography variant="h6" sx={{ color: '#e31837', fontSize: '15px', fontWeight: 600 }}>
              NEFT / NACH / Branch
            </Typography>
            {expandedSections.neftNach ? <KeyboardArrowUpIcon sx={{ color: '#666' }} /> : <KeyboardArrowDownIcon sx={{ color: '#666' }} />}
          </Box>
          <Collapse in={expandedSections.neftNach} timeout="auto">
            <Box sx={{ mt: 2 }}>
              <DetailRow label="Service Branch" value={mockPolicyDetails.serviceBranch} />
              <DetailRow label="NEFT Registered" value={mockPolicyDetails.neftRegistered} />
              <DetailRow label="NACH Registered" value={mockPolicyDetails.nachRegistered} />
            </Box>
          </Collapse>
        </Paper>

        <Paper sx={{ p: 2, mb: 1, borderRadius: 1, boxShadow: '0 1px 3px rgba(0,0,0,0.12)' }}>
          <Box 
            onClick={() => handleSectionToggle('nominee')} 
            sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              cursor: 'pointer'
            }}
          >
            <Typography variant="h6" sx={{ color: '#e31837', fontSize: '15px', fontWeight: 600 }}>
              NOMINEE DETAILS
            </Typography>
            {expandedSections.nominee ? <KeyboardArrowUpIcon sx={{ color: '#666' }} /> : <KeyboardArrowDownIcon sx={{ color: '#666' }} />}
          </Box>
          <Collapse in={expandedSections.nominee} timeout="auto">
            <Box sx={{ mt: 2 }}>
              <DetailRow label="Nominee Name" value={mockPolicyDetails.nomineeName} />
              <DetailRow label="Nominee Relation" value={mockPolicyDetails.nomineeRelation} />
            </Box>
          </Collapse>
        </Paper>

        <Paper sx={{ p: 2, mb: 1, borderRadius: 1, boxShadow: '0 1px 3px rgba(0,0,0,0.12)' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography variant="h6" sx={{ color: '#e31837', fontSize: '15px', fontWeight: 600 }}>
              BANK DETAILS
            </Typography>
          </Box>
          <Box sx={{ mt: 1 }}>
            <Typography variant="body2" sx={{ 
              color: '#2196f3', 
              fontSize: '13px', 
              fontWeight: 600,
              textDecoration: 'underline',
              textUnderlineOffset: '2px',
              cursor: 'pointer'
            }}>
              EDIT BANK DETAILS
            </Typography>
          </Box>
        </Paper>
      </Box>

      {/* Fixed Action Buttons */}
      <Box sx={{ position: 'fixed', bottom: 16, right: 16, display: 'flex', flexDirection: 'column', gap: 1 }}>
        <IconButton 
          sx={{ 
            bgcolor: '#e31837', 
            color: 'white', 
            width: 56, 
            height: 56, 
            boxShadow: '0 3px 5px rgba(0,0,0,0.2)',
            '&:hover': { bgcolor: '#c41230' } 
          }}
        >
          <ShareIcon />
        </IconButton>
        <IconButton 
          sx={{ 
            bgcolor: '#e31837', 
            color: 'white', 
            width: 56, 
            height: 56, 
            boxShadow: '0 3px 5px rgba(0,0,0,0.2)',
            '&:hover': { bgcolor: '#c41230' } 
          }}
        >
          <MoreVertIcon />
        </IconButton>
      </Box>
    </Box>
  );
};

export default PolicyDetails;