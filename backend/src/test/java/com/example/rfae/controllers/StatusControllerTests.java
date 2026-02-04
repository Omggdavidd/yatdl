package com.example.rfae.controllers;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;

import java.io.ByteArrayInputStream;
import java.io.InputStream;
import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;

class StatusControllerTests {

    private StatusController controller;

    @BeforeEach
    void setUp() {
        controller = new StatusController();
    }

    @Test
    void testStatus() {
        Map<String, String> status = controller.status();
        assertEquals("UP", status.get("status"));
        assertEquals("RFAE - Recreational Facility Access & Equity (Canada-wide) ", status.get("application"));
        assertEquals("Backend is running successfully", status.get("message"));
    }

    @Test
    void testInfo() {
        Map<String, String> info = controller.info();
        assertEquals("RFAE", info.get("name"));
        assertEquals("Recreational Facility Access & Equity Application", info.get("description"));
        assertEquals("1.0.0-placeholder", info.get("version"));
        assertEquals("In Development", info.get("status"));
    }

    @Test
    void testGetLocationsWithValidCsv() throws Exception {
        String csv = "Name,Latitude,Longitude\n" +
                     "Park1,45.4215,-75.6972\n" +
                     "Park2,43.6532,-79.3832\n";

        InputStream testStream = new ByteArrayInputStream(csv.getBytes());
        StatusController controllerSpy = Mockito.spy(controller);
        Mockito.doReturn(testStream).when(controllerSpy).getClassResourceAsStream("/ODRSF.csv");

        List<Map<String, String>> locations = controllerSpy.getLocations();
        assertEquals(2, locations.size());

        Map<String, String> firstLocation = locations.get(0);
        assertEquals("Park1", firstLocation.get("Name"));
        assertEquals("45.4215", firstLocation.get("Latitude"));
        assertEquals("-75.6972", firstLocation.get("Longitude"));
    }

    @Test
    void testGetLocationsWithEmptyCsv() throws Exception {
        String csv = "";
        InputStream testStream = new ByteArrayInputStream(csv.getBytes());
        StatusController controllerSpy = Mockito.spy(controller);
        Mockito.doReturn(testStream).when(controllerSpy).getClassResourceAsStream("/ODRSF.csv");
        List<Map<String, String>> locations = controllerSpy.getLocations();
        assertTrue(locations.isEmpty());
    }

    @Test
    void testGetLocationsWithInvalidNumbers() throws Exception {
        String csv = "Name,Latitude,Longitude\n" +
                     "Park1,blabla,75.0\n" +
                     "Park2,43.0,blabla\n";

        InputStream testStream = new ByteArrayInputStream(csv.getBytes());
        StatusController controllerSpy = Mockito.spy(controller);
        Mockito.doReturn(testStream).when(controllerSpy).getClassResourceAsStream("/ODRSF.csv");

        List<Map<String, String>> locations = controllerSpy.getLocations();
        assertTrue(locations.isEmpty());
    }
}
