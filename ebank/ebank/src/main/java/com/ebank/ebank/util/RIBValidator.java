package com.ebank.ebank.util;


public class RIBValidator {

    public static boolean isValid(String rib) {
        return rib != null && rib.length() >= 10;
    }
}

