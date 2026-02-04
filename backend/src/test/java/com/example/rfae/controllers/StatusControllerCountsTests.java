package com.example.rfae.controllers;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;

import java.io.ByteArrayInputStream;
import java.io.InputStream;
import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;

class StatusControllerCountsTests {

    private StatusController controller;

    @BeforeEach
    void setUp() {
        controller = new StatusController();
    }

    @Test
    void testGetCountsByProvinceFromCsv_sortedAndMapped() throws Exception {
        String csv = "PR_UID,ODRSF_facility_type,Latitude,Longitude\n" +
                     "35,,43.6532,-79.3832\n" +
                     "35,,43.7000,-79.4000\n" +
                     "35,,43.6500,-79.3800\n" +
                     "35,,43.6400,-79.3700\n" +
                     "24,,46.8139,-71.2080\n" +
                     "24,,46.8200,-71.2000\n";

        InputStream testStream = new ByteArrayInputStream(csv.getBytes());
        StatusController controllerSpy = Mockito.spy(controller);
        Mockito.doReturn(testStream).when(controllerSpy).getClassResourceAsStream("/ODRSF.csv");

        List<Map<String, Object>> counts = controllerSpy.getCountsByProvinceFromCsv(null);

        assertNotNull(counts);
        assertTrue(counts.size() >= 2);

        Map<String, Object> first = counts.get(0);
        Map<String, Object> second = counts.get(1);

        assertEquals("ON", first.get("code"));
        assertEquals("Ontario", first.get("name"));
        assertEquals(4, ((Number) first.get("count")).intValue());

        assertEquals("QC", second.get("code"));
        assertEquals("Quebec", second.get("name"));
        assertEquals(2, ((Number) second.get("count")).intValue());
    }

    @Test
    void testGetCountsByProvinceFromCsv_filterByType() throws Exception {
        String csv = "PR_UID,ODRSF_facility_type,Latitude,Longitude\n" +
                     "35,gym,43.65,-79.38\n" +
                     "35,beach,43.66,-79.39\n" +
                     "24,gym,46.81,-71.21\n" +
                     "24,gym,46.82,-71.20\n";

        InputStream testStream = new ByteArrayInputStream(csv.getBytes());
        StatusController controllerSpy = Mockito.spy(controller);
        Mockito.doReturn(testStream).when(controllerSpy).getClassResourceAsStream("/ODRSF.csv");

        List<Map<String, Object>> counts = controllerSpy.getCountsByProvinceFromCsv("gym");

        assertNotNull(counts);
        assertEquals(2, counts.size());

        Map<String, Object> qc = counts.stream().filter(m -> "QC".equals(m.get("code"))).findFirst().orElse(null);
        Map<String, Object> on = counts.stream().filter(m -> "ON".equals(m.get("code"))).findFirst().orElse(null);

        assertNotNull(on);
        assertNotNull(qc);

        assertEquals(1, ((Number) on.get("count")).intValue());
        assertEquals(2, ((Number) qc.get("count")).intValue());
    }

    @Test
    void testGetCountsByProvinceFromCsv_skipsInvalidLatLon() throws Exception {
        String csv = "PR_UID,ODRSF_facility_type,Latitude,Longitude\n" +
                     "35,,43.65,-79.38\n" +
                     "35,,not_a_number,-79.39\n" +
                     "24,,46.81,not_a_number\n" +
                     "24,,46.82,-71.20\n";

        InputStream testStream = new ByteArrayInputStream(csv.getBytes());
        StatusController controllerSpy = Mockito.spy(controller);
        Mockito.doReturn(testStream).when(controllerSpy).getClassResourceAsStream("/ODRSF.csv");

        List<Map<String, Object>> counts = controllerSpy.getCountsByProvinceFromCsv(null);

        assertNotNull(counts);
        assertEquals(2, counts.size());

        counts.forEach(m -> assertEquals(1, ((Number) m.get("count")).intValue()));
    }
}
