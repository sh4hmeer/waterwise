package com.waterwise.cis4900.spring.template.starterTest;

import static org.junit.jupiter.api.Assertions.assertNull;

import org.junit.jupiter.api.Test;

public class RandomTest {
    @Test
    public void testVariableIsNull() {
        String temp = null;
        assertNull(temp, "This should be null");
    }
}
