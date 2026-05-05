const axios = require("axios");
const { BASE_URL } = require("../config/nibss");


exports.verifyBVN = async (bvn) => {
  return axios.post(`${BASE_URL}/verify-bvn`, { bvn }, {
    headers: { Authorization: `Bearer ${process.env.NIBSS_API_KEY}` }
  });
};

exports.verifyNIN = async (nin) => {
  return axios.post(`${BASE_URL}/verify-nin`, { nin });
};

exports.nameEnquiry = async (accountNumber, bankCode) => {
  return axios.post(`${BASE_URL}/name-enquiry`, {
    accountNumber,
    bankCode
  });
};

exports.interBankTransfer = async (payload) => {
  return axios.post(`${BASE_URL}/transfer`, payload);
};

exports.getBanks = async () => {
  return axios.get(`${BASE_URL}/banks`);
};

exports.getBVNDetails = async (bvn) => {
  return axios.get(`${BASE_URL}/bvn-details/${bvn}`);
}
