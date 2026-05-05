exports.onboardCustomer = async (req, res) => {
  const { fullName, email, bvn, nin } = req.body;

  try {
    let verification;

    if (bvn) {
      verification = await verifyBVN(bvn);
    } else if (nin) {
      verification = await verifyNIN(nin);
    } else {
      return res.status(400).json({ msg: "BVN or NIN required" });
    }

    if (!verification.data.success) {
      return res.status(400).json({ msg: "Verification failed" });
    }

    const customer = await Customer.create({
      fullName,
      email,
      bvn,
      nin,
      isVerified: true
    });

    res.json(customer);

  } catch (err) {
    res.status(500).json(err.message);
  }
};