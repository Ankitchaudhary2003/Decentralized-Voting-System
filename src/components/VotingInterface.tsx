// src/components/VotingInterface.tsx
import React, { useState, useEffect } from "react";
import { Wallet } from "ethers";
import { toast } from "react-toastify";

interface VotingInterfaceProps {
  token: string; // voter unique token
  onVoteComplete: () => void;
}

const VotingInterface: React.FC<VotingInterfaceProps> = ({ token, onVoteComplete }) => {
  const [publicAddress, setPublicAddress] = useState<string | null>(null);
  const [voteSuccess, setVoteSuccess] = useState(false);
  const [isVoting, setIsVoting] = useState(false);

  // Generate Anonymous Public Identity (no private key stored)
  useEffect(() => {
    if (token) {
      try {
        const wallet = Wallet.createRandom();
        setPublicAddress(wallet.address); // only public address
        toast.success("Anonymous identity generated!");
      } catch (err) {
        console.error("Wallet generation failed:", err);
        toast.error("Failed to generate identity.");
      }
    }
  }, [token]);

  // When user clicks vote
  const castVote = (option: string) => {
    if (!publicAddress) {
      toast.error("Wallet not generated!");
      return;
    }

    setIsVoting(true);

    try {
      // Get existing votes safely
      let votes: any[] = [];
      try {
        votes = JSON.parse(localStorage.getItem("votes") || "[]");
        if (!Array.isArray(votes)) votes = [];
      } catch {
        votes = [];
      }

      // Prevent duplicate vote by same token
      if (votes.find(v => v.token === token)) {
        toast.error("You have already voted!");
        setIsVoting(false);
        return;
      }

      // Push new vote
      votes.push({
        token,
        address: publicAddress,
        vote: option,
        time: new Date().toISOString(),
      });

      // Store updated votes
      localStorage.setItem("votes", JSON.stringify(votes));

      toast.success("Vote cast successfully!");
      setVoteSuccess(true);

      // Destroy public identity after short delay
      setTimeout(() => {
        setPublicAddress(null);
        setIsVoting(false);
        if (onVoteComplete) onVoteComplete();
      }, 1500);
    } catch (err) {
      console.error("Vote error:", err);
      toast.error("Something went wrong while casting vote.");
      setIsVoting(false);
    }
  };

  return (
    <div className="p-4 bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-3">Anonymous Voting</h2>

      {publicAddress ? (
        <p className="text-sm text-gray-600 mb-3">
          Your temporary public identity:{" "}
          <span className="font-mono">{publicAddress}</span>
        </p>
      ) : voteSuccess ? (
        <p className="text-green-600 font-semibold mb-3">Vote Recorded! Identity destroyed.</p>
      ) : (
        <p>Generating identity...</p>
      )}

      {!voteSuccess && publicAddress && (
        <div className="space-y-3 mt-4">
          <button
            onClick={() => castVote("Option A")}
            disabled={isVoting}
            className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
          >
            Vote Option A
          </button>
          <button
            onClick={() => castVote("Option B")}
            disabled={isVoting}
            className="bg-green-600 text-white px-4 py-2 rounded disabled:opacity-50"
          >
            Vote Option B
          </button>
        </div>
      )}

      {isVoting && <p className="text-gray-500 mt-3">Casting your vote...</p>}
    </div>
  );
};

export default VotingInterface;
