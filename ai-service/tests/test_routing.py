import pytest
from unittest.mock import patch, MagicMock
from modules.coordinator.agent import coordinator_agent
from modules.coordinator.exceptions import UnknownDomainError

@pytest.mark.asyncio
async def test_coordinator_agent_greeting_short_circuit():
    with patch("modules.coordinator.intent_detector.intent_detector.detect_intent") as mock_detect:
        # Mocking the classification
        mock_detect.return_value = MagicMock(domain="general", intent="GREETING")

        response = await coordinator_agent.process(user_message="Hello AI")

        assert "Hello! I'm your WorkPilot AI assistant" in response
        mock_detect.assert_called_once()
        # Planner should not be called

@pytest.mark.asyncio
async def test_coordinator_agent_thanks_short_circuit():
    with patch("modules.coordinator.intent_detector.intent_detector.detect_intent") as mock_detect:
        mock_detect.return_value = MagicMock(domain="general", intent="THANKS")

        response = await coordinator_agent.process(user_message="Thank you!")

        assert "You're welcome!" in response
        mock_detect.assert_called_once()

@pytest.mark.asyncio
async def test_coordinator_agent_unknown_domain_returns_controlled_error():
    with patch("modules.coordinator.intent_detector.intent_detector.detect_intent") as mock_detect:
        mock_detect.return_value = MagicMock(domain="unknown", intent="BOOK_FLIGHT")

        with patch("modules.coordinator.agent.orchestration_planner.generate_plan") as plan:
            response = await coordinator_agent.process(user_message="Book me a flight to Mars")
        assert str(UnknownDomainError("unknown")) in response
        plan.assert_not_called()
