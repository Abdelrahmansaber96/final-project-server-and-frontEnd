import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import {
  getUserDeals,
  updateDealStatus,
  sendDealMessage,
} from "../redux/slices/dealSlice";
import {
  MessageSquare,
  CheckCircle,
  XCircle,
  Clock,
  DollarSign,
  Building2,
  User,
  Send,
  Loader2,
  FileText,
} from "lucide-react";
import Navbar from "../home_page/components/Navbar";
import Footer from "../home_page/components/Footer";

const DealsPage = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.authReducer);
  const { deals, loading } = useSelector((state) => state.dealsReducer);

  const [selectedDeal, setSelectedDeal] = useState(null);
  const [messageText, setMessageText] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  useEffect(() => {
    if (user?._id) {
      dispatch(getUserDeals(user._id));
    }
  }, [dispatch, user]);

  const getStatusColor = (status) => {
    switch (status) {
      case "accepted":
        return "bg-green-100 text-green-700 border-green-200";
      case "rejected":
        return "bg-red-100 text-red-700 border-red-200";
      case "cancelled":
        return "bg-gray-100 text-gray-700 border-gray-200";
      case "closed":
        return "bg-blue-100 text-blue-700 border-blue-200";
      default:
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "accepted":
        return <CheckCircle className="w-4 h-4" />;
      case "rejected":
        return <XCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const handleStatusUpdate = async (dealId, newStatus) => {
    await dispatch(updateDealStatus({ dealId, status: newStatus }));
    dispatch(getUserDeals(user._id));
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!messageText.trim() || !selectedDeal) return;

    await dispatch(
      sendDealMessage({ dealId: selectedDeal._id, text: messageText })
    );
    setMessageText("");
    dispatch(getUserDeals(user._id));
  };

  const filteredDeals = deals.filter((deal) =>
    filterStatus === "all" ? true : deal.status === filterStatus
  );

  const isSeller = (deal) => deal.seller?._id === user?._id;

  return (
    <div className="min-h-screen bg-light-gray">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-primary-navy mb-2">
            My Deals & Offers
          </h1>
          <p className="text-text-light">
            Manage your property deals and negotiations
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto">
          {[
            { label: "All", value: "all" },
            { label: "Pending", value: "pending" },
            { label: "Accepted", value: "accepted" },
            { label: "Rejected", value: "rejected" },
            { label: "Closed", value: "closed" },
          ].map((tab) => (
            <button
              key={tab.value}
              onClick={() => setFilterStatus(tab.value)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all whitespace-nowrap ${
                filterStatus === tab.value
                  ? "bg-accent-gold text-primary-navy"
                  : "bg-white text-text-light hover:bg-gray-50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-12 h-12 text-accent-gold animate-spin" />
          </div>
        ) : filteredDeals.length === 0 ? (
          /* Empty State */
          <div className="bg-white rounded-xl p-12 text-center">
            <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-primary-navy mb-2">
              No Deals Found
            </h3>
            <p className="text-text-light">
              {filterStatus === "all"
                ? "You don't have any deals yet"
                : `No ${filterStatus} deals found`}
            </p>
          </div>
        ) : (
          /* Deals Grid */
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredDeals.map((deal) => (
              <motion.div
                key={deal._id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                {/* Deal Header */}
                <div className="p-6 border-b border-gray-100">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Building2 className="w-8 h-8 text-primary-navy" />
                      <div>
                        <h3 className="font-bold text-primary-navy text-lg">
                          {deal.property?.title || "Property"}
                        </h3>
                        <p className="text-sm text-text-light">
                          {deal.property?.location?.city},{" "}
                          {deal.property?.location?.area}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(
                        deal.status
                      )}`}
                    >
                      {getStatusIcon(deal.status)}
                      {deal.status.toUpperCase()}
                    </span>
                  </div>

                  {/* Price Info */}
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-text-light mb-1">
                        Listed Price
                      </p>
                      <p className="text-lg font-bold text-primary-navy">
                        ${(deal.property?.price || 0).toLocaleString()}
                      </p>
                    </div>
                    <div className="bg-accent-gold/10 rounded-lg p-3">
                      <p className="text-xs text-text-light mb-1">
                        Your Offer
                      </p>
                      <p className="text-lg font-bold text-accent-gold">
                        ${(deal.offerPrice || 0).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  {/* Parties */}
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-text-light" />
                      <span className="text-text-light">
                        {isSeller(deal) ? "Buyer" : "Seller"}:
                      </span>
                      <span className="font-semibold text-primary-navy">
                        {isSeller(deal)
                          ? deal.buyer?.name
                          : deal.seller?.name}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Messages Preview */}
                <div className="p-6 bg-gray-50">
                  <div className="flex items-center gap-2 mb-3">
                    <MessageSquare className="w-5 h-5 text-accent-gold" />
                    <h4 className="font-semibold text-primary-navy">
                      Messages ({deal.messages?.length || 0})
                    </h4>
                  </div>

                  <div className="space-y-2 max-h-40 overflow-y-auto mb-3">
                    {deal.messages?.slice(-2).map((msg, idx) => (
                      <div
                        key={idx}
                        className={`p-2 rounded-lg text-sm ${
                          msg.sender === user?._id
                            ? "bg-accent-gold/20 ml-8"
                            : "bg-white mr-8"
                        }`}
                      >
                        <p className="text-text-dark">{msg.text}</p>
                        <p className="text-xs text-text-light mt-1">
                          {new Date(msg.sentAt).toLocaleDateString()}
                        </p>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => setSelectedDeal(deal)}
                    className="w-full px-4 py-2 bg-primary-navy text-white rounded-lg hover:bg-primary-navy/90 transition-colors font-semibold"
                  >
                    View Details & Chat
                  </button>
                </div>

                {/* Actions (Seller Only) */}
                {isSeller(deal) && deal.status === "pending" && (
                  <div className="p-6 border-t border-gray-100 flex gap-3">
                    <button
                      onClick={() => handleStatusUpdate(deal._id, "accepted")}
                      className="flex-1 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-semibold flex items-center justify-center gap-2"
                    >
                      <CheckCircle className="w-4 h-4" />
                      Accept
                    </button>
                    <button
                      onClick={() => handleStatusUpdate(deal._id, "rejected")}
                      className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-semibold flex items-center justify-center gap-2"
                    >
                      <XCircle className="w-4 h-4" />
                      Reject
                    </button>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Deal Details Modal */}
      <AnimatePresence>
        {selectedDeal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedDeal(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6 z-10">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-primary-navy">
                    Deal Details
                  </h2>
                  <button
                    onClick={() => setSelectedDeal(null)}
                    className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors"
                  >
                    <XCircle className="w-6 h-6 text-text-light" />
                  </button>
                </div>
              </div>

              {/* Messages */}
              <div className="p-6 space-y-4">
                {selectedDeal.messages?.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${
                      msg.sender === user?._id
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[70%] p-4 rounded-lg ${
                        msg.sender === user?._id
                          ? "bg-accent-gold text-white"
                          : "bg-gray-100 text-text-dark"
                      }`}
                    >
                      <p>{msg.text}</p>
                      <p className="text-xs mt-2 opacity-70">
                        {new Date(msg.sentAt).toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Send Message Form */}
              <form
                onSubmit={handleSendMessage}
                className="sticky bottom-0 bg-white border-t border-gray-200 p-6"
              >
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    placeholder="Type your message..."
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-gold focus:border-accent-gold"
                  />
                  <button
                    type="submit"
                    disabled={!messageText.trim()}
                    className="px-6 py-3 bg-accent-gold text-white rounded-lg hover:bg-accent-gold/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    Send
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default DealsPage;
