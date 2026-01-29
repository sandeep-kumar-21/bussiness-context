const Claim = require('../models/Claim');
const Deal = require('../models/Deal');

exports.createClaim = async (req, res) => {
  const { dealId } = req.body;
  try {
    const deal = await Deal.findById(dealId);
    if (!deal) return res.status(404).json({ message: 'Deal not found' });

    // Business Gate
    if (deal.isLocked && !req.user.isVerified) {
      return res.status(403).json({ message: 'Verification required for this deal.' });
    }

    const claim = await Claim.create({ user: req.user._id, deal: dealId });
    res.status(201).json(claim);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getUserClaims = async (req, res) => {
  const claims = await Claim.find({ user: req.user._id }).populate('deal');
  res.json(claims);
};