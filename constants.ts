export const DEFAULT_SIDE_FILTERS = [
  {
    key: "exception.serviceName",
    opt: "contain",
    value: ["/order/basicCateringOrder/page"]
  },
  {
    key: "exception.excepName",
    opt: "contain",
    value: ["MongoSocketReadTimeoutException"]
  }
];

export const APP_MAPPING: Record<string, string> = {
  "cloudyee-campus-web": "e9eb8d50-7e26-4bd6-b4b8-d13dc77462d5",
  "cloudyee-metabase": "778cfcf9-dbdf-44fb-9db3-9ca05e0a7fa8",
  "cloudyee-onlord-actmgt": "907356d3-d480-4e05-9945-f732a95acde9",
  "cloudyee-onlord-customer": "bd5c6122-09c2-4eed-b95e-2738cc7338a4",
  "cloudyee-onlord-customer-2": "1ce46fa4-f9d7-4476-ad97-29be39c48045",
  "cloudyee-onlord-mermgt": "5eee3e8e-a0b0-4ba7-8068-c5f9ad705a04",
  "cloudyee-onlord-ordmgt": "d622d375-f04a-42e7-97cf-8e6976d2b950",
  "cloudyee-onlord-rpt": "852dbb98-5dd0-4be4-9329-3a39fa45566e",
  "cloudyee-onlord-smc": "7f2dae54-d8bc-4001-9488-a857798bcaed",
  "cloudyee-onlord-tasks": "e6000d1c-ec73-4306-8e28-b1935696cd82",
  "dscloud-file": "b0ae37ef-709c-42bc-93a0-20fdde5bf461",
  "dscloud-framework-web": "0d0e20bc-4712-4fce-88c0-0d4cca49bd55",
  "dscloud-gateway": "f7d18b16-7a1d-4fe8-a578-3d79aef8bfe2",
  "dscloud-main": "0ed2f096-9bdf-48de-b8b5-162c6c7fb44e",
  "dscloud-message": "42749b7d-25d7-4101-81d3-a8b9f27cdd3f",
  "dscloud-oauth2": "ebc2f3a4-ede9-427a-a358-1ca6948e3121",
  "dscloud-oauth2-2": "c1f80c3c-ddc5-46ef-b12a-c53154ed54a5",
  "dscloud-thirdparty-service": "abd793d9-6cb8-49e3-bbd3-9e6589312565",
  "dscloud-thirdparty-web": "53bc9e3c-030c-4a33-95b8-afaaceb10008"
};