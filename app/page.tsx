"use client";
import React from "react";
import { Button, Space, Typography } from "antd";

const { Title } = Typography;

export default function Page() {
  return (
    <div style={{ padding: "2rem" }}>
      <Title level={3}>Ant Design Button Variations</Title>
      <Space direction="vertical">
        {/* Primary Button */}
        <Button type="primary">Primary Button</Button>

        {/* Danger Primary */}
        <Button type="primary" danger>
          Danger Primary
        </Button>

        {/* Dashed Ghost */}
        <Button type="dashed" ghost>
          Dashed Ghost
        </Button>

        {/* Text Disabled */}
        <Button type="text" disabled>
          Disabled Text
        </Button>

        {/* Link Button */}
        <Button type="link">Link Button</Button>

        {/* Bonus Creative Styling */}
        <Button
          type="primary"
          style={{
            background: "linear-gradient(90deg, #ff7e5f, #feb47b)",
            border: "none",
            color: "#fff",
          }}
        >
          Gradient Primary
        </Button>
      </Space>
    </div>
  );
}
