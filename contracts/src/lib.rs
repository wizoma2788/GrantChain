#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, token, Address, Env, Vec};

/// Represents a single milestone in the grant escrow.
#[contracttype]
#[derive(Clone)]
pub struct Milestone {
    pub id: u32,
    pub amount: i128,
    pub completed: bool,
    pub approved: bool,
}

/// Storage keys for contract state.
#[contracttype]
pub enum DataKey {
    Grantor,
    Grantee,
    Token,
    Milestones,
    Status,
}

/// The overall status of the escrow contract.
#[contracttype]
#[derive(Clone, PartialEq)]
pub enum EscrowStatus {
    Active,
    Completed,
    Disputed,
    Cancelled,
}

#[contract]
pub struct GrantEscrow;

#[contractimpl]
impl GrantEscrow {
    /// Initialize the escrow with grantor, grantee, token, and milestone amounts.
    /// TODO: Implement initialization — see issue #30
    pub fn initialize(
        _env: Env,
        _grantor: Address,
        _grantee: Address,
        _token: Address,
        _milestone_amounts: Vec<i128>,
    ) {
        todo!("Implement: store state, create milestones, transfer total from grantor")
    }

    /// Grantee marks a milestone as completed and submits evidence.
    /// TODO: Implement milestone submission — see issue #30
    pub fn submit_milestone(_env: Env, _grantee: Address, _milestone_id: u32) {
        todo!("Implement: auth check, mark milestone completed, emit event")
    }

    /// Grantor approves a completed milestone and triggers USDC release.
    /// TODO: Implement milestone approval — see issue #30
    pub fn approve_milestone(_env: Env, _grantor: Address, _milestone_id: u32) {
        todo!("Implement: auth check, call token::Client to transfer USDC to grantee")
    }

    /// Either party raises a dispute on a milestone.
    /// TODO: Implement dispute logic — see issue #31
    pub fn raise_dispute(_env: Env, _caller: Address, _milestone_id: u32) {
        todo!("Implement: auth check, set status to Disputed, emit event")
    }

    /// Admin or arbiter resolves a dispute.
    /// TODO: Implement dispute resolution — see issue #31
    pub fn resolve_dispute(
        _env: Env,
        _resolver: Address,
        _milestone_id: u32,
        _release_to_grantee: bool,
    ) {
        todo!("Implement: auth check, distribute USDC based on resolution")
    }

    /// Returns all milestones.
    pub fn get_milestones(_env: Env) -> Vec<Milestone> {
        todo!("Implement: read milestones from storage")
    }

    /// Returns the current escrow status.
    pub fn get_status(_env: Env) -> EscrowStatus {
        todo!("Implement: read status from storage")
    }
}

mod test;