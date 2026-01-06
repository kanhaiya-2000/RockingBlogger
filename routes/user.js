const express = require('express');
const router = express.Router();
const { Verify, VerifyWithoutThrowingError } = require('../middleware/auth');

const {
  getUser,
  postStory,
  editYourDetail,
  changePassword,
  requestOTP,
  feed,
  sendNotice,
  togglefollowPeople,
  togglefollowTopic,
  searchUser,
  getSuggestedStory,
  togglesaveStory,
  removeFromReadingList,
  addToReadingList,
  getUserData,
  getFollowingStories,
  getSuggestedUser,
  getsuggestedTopic
} = require('../controllers/user');

// Public routes (no auth required)
router.get('/search', VerifyWithoutThrowingError, searchUser);
router.get('/getuserdata/:uid', VerifyWithoutThrowingError, getUserData);
router.get('/getfollowingstory', VerifyWithoutThrowingError, getFollowingStories);
router.get('/getsuggestedstory', VerifyWithoutThrowingError, getSuggestedStory);
router.get('/getsuggesteduser', VerifyWithoutThrowingError, getSuggestedUser);
router.get('/getsuggestedtopic', VerifyWithoutThrowingError, getsuggestedTopic);
router.get('/:uid', VerifyWithoutThrowingError, getUser);
router.post('/', VerifyWithoutThrowingError, feed);

// Protected routes (auth required)
router.post('/addstory', Verify, postStory);
router.put('/', Verify, editYourDetail);
router.post('/changepassword', Verify, changePassword);
router.get('/requestOTP', Verify, requestOTP);
router.get('/getnotice', Verify, sendNotice);
router.post('/togglefollowpeople', Verify, togglefollowPeople);
router.post('/togglefollowtopic', Verify, togglefollowTopic);
router.get('/addtoreadinglist/:sid', Verify, addToReadingList);
router.get('/togglesavestory/:sid', Verify, togglesaveStory);
router.get('/removefromreadinglist/:sid', Verify, removeFromReadingList);

module.exports = router;
