package com.eventmgmt.system.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.eventmgmt.system.model.Membership;

public interface MembershipRepository extends JpaRepository<Membership, Long> {
}
