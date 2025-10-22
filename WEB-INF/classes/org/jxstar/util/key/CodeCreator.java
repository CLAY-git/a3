package org.jxstar.util.key;

import java.util.Map;
import org.jxstar.dao.BaseDao;
import org.jxstar.dao.DaoParam;
import org.jxstar.dao.pool.TenantRoute;
import org.jxstar.service.define.DefineDataManger;
import org.jxstar.util.DateUtil;
import org.jxstar.util.MapUtil;
import org.jxstar.util.StringUtil;
import org.jxstar.util.config.SystemVar;
import org.jxstar.util.factory.FactoryUtil;
import org.jxstar.util.log.Log;

public class CodeCreator {
	private static CodeCreator _instance = new CodeCreator();

	private static Log _log = Log.getInstance();
	private static BaseDao _dao = BaseDao.getInstance();

	private static final int POOL_SIZE = 10;

	public static Map<String, KeyInfo> _keyList = FactoryUtil.newMap();

	private static TenantRoute _route = TenantRoute.getInstance();

	public Map<String, KeyInfo> getKeyList() {
		return _keyList;
	}

	public static CodeCreator getInstance() {
		return _instance;
	}

	public String createCode(String funId) {
		return createCode(funId, null);
	}

	public String createCodeByTenantId(String funId, String tenantId) {
		return createCodeByTenantId(funId, null, tenantId);
	}

	public String createCode(String funId, Map<String, String> mpValue) {
		return createCodeByTenantId(funId, mpValue, null);
	}

	public String createCodeByTenantId(String funId, Map<String, String> mpValue, String tenantId) {
		if (tenantId == null || tenantId.length() == 0) {
			tenantId = _route.getTenantID();
		}
		if (funId == null || funId.length() == 0) {
			_log.showWarn("new funcode param funid is null!!");
			return "";
		}

		String format = "";

		String extValue = "";

		String serialCode = "";

		Map<String, String> mpRule = null;

		String sql = "select code_ext, code_no, code_length from sys_coderule where tenant_id = ? and fun_id = ?";
		DaoParam sparam = _dao.createParam(sql);
		sparam.setTenantRoute(tenantId);

		sparam.addStringValue(tenantId);
		sparam.addStringValue(funId);
		mpRule = _dao.queryMap(sparam);

		boolean custRule = false;

		format = MapUtil.getValue(mpRule, "code_ext");
		if (format.length() > 0 && (format.charAt(0) == ':' || mpValue != null)) {
			custRule = true;
		}

		if (custRule) {
			String code_len = MapUtil.getValue(mpRule, "code_length", "0");
			serialCode = mpRule.get("code_no");

			_log.showDebug("custom code rule code_ext={0} code_no={1} code_length={2}",
					new Object[] { format, serialCode, code_len });

			extValue = getCodeExtend(format, mpValue);
			_log.showDebug("custom code rule extvalue={0}", new Object[] { extValue });

			String tmpVal = extValue + serialCode;
			int len = Integer.parseInt(code_len);
			if (len > tmpVal.length()) {
				int n = len - tmpVal.length();
				StringBuilder sbtmp = new StringBuilder();
				for (int i = 0; i < n; i++) {
					sbtmp.append(serialCode.charAt(0));
				}
				serialCode = sbtmp.append(serialCode).toString();
				_log.showDebug("custom code rule: serialcode add length after={0}", new Object[] { serialCode });
			}

		} else {

			format = SystemVar.getValue("code.rule.format", "yyyyMM");
			if (format.length() > 0) {
				extValue = DateUtil.getDateValue(format);
			}

			serialCode = SystemVar.getValue("code.rule.serial", "000000");
		}

		return createCodeByTenantId(funId, extValue, serialCode, tenantId);
	}

	public String createCode(String funId, String extValue, String serialCode) {
		return createCodeByTenantId(funId, extValue, serialCode, null);
	}

	public String createCodeByTenantId(String funId, String extValue, String serialCode, String tenantId) {
		if (tenantId == null || tenantId.length() == 0) {
			tenantId = _route.getTenantID();
		}

		DefineDataManger manger = DefineDataManger.getInstance();
		Map<String, String> mpFun = manger.getFunData(funId);

		String prefix = mpFun.get("code_prefix");

		String tableName = mpFun.get("table_name");

		return createTableCodeByTenantId(tableName, prefix, extValue, serialCode, tenantId);
	}

	public String createTableCode(String tableName, String prefix, String extend, String serialCode) {
		return createTableCodeByTenantId(tableName, prefix, extend, serialCode, null);
	}

	public String createTableCodeByTenantId(String tableName, String prefix, String extend, String serialCode,
			String tenantId) {
		if (tenantId == null || tenantId.length() == 0) {
			tenantId = _route.getTenantID();
		}
		if (tableName == null || tableName.length() == 0) {
			_log.showWarn("tablename param is null!!");
			return "";
		}

		if (prefix == null)
			prefix = "";

		if (extend == null)
			extend = "";

		if (serialCode == null)
			serialCode = "";

		String codeValue = prefix + extend;

		String serialNo = createSerialNo(tableName, codeValue, serialCode, tenantId);

		String newCode = codeValue + serialNo;
		_log.showDebug("=====new code value=" + newCode);

		return newCode;
	}

	private String getCodeExtend(String format, Map<String, String> mpValue) {
		String retVal = "";
		if (format == null || format.length() == 0) {
			return retVal;
		}

		format = format.trim();
		if (format.charAt(0) == ':') {
			retVal = DateUtil.getDateValue(format.substring(1));
		} else {
			retVal = MapUtil.getValue(mpValue, format);

			if (retVal.length() == 0) {
				String field = StringUtil.getNoTableCol(format);
				retVal = MapUtil.getValue(mpValue, field);
			}
		}

		return retVal;
	}

	private synchronized String createSerialNo(String tableName, String extValue, String serialCode, String tenantId) {
		int dbmax = 0;
		if (extValue.length() == 0) {
			extValue = "null";
		}
		tableName = tableName.toLowerCase();
		String ssql = "select max_value from sys_tablecode where tenant_id = ? and table_name = ? and code_ext = ?";
		DaoParam sparam = CodeCreator._dao.createParam(ssql);
		sparam.setTenantRoute(tenantId);
		sparam.addStringValue(tenantId);
		sparam.addStringValue(tableName);
		sparam.addStringValue(extValue);
		Map<String, String> mpMax = _dao.queryMap(sparam);
		if (!mpMax.isEmpty()) {
			dbmax = Integer.parseInt(mpMax.get("max_value"));
			String usql = "update sys_tablecode set max_value = max_value + ? where tenant_id = ? and table_name = ? and code_ext = ?";
			DaoParam uparam = CodeCreator._dao.createParam(usql);
			uparam.setTenantRoute(tenantId);
			uparam.setUseTransaction(false);
			uparam.addIntValue("1");
			uparam.addStringValue(tenantId);
			uparam.addStringValue(tableName);
			uparam.addStringValue(extValue);
			if (!_dao.update(uparam)) {
				_log.showWarn("get next code no update error!! tablename={0} extvalue={1}!!",
						new Object[] { tableName, extValue });
			}
		} else {
			String usql = "insert into sys_tablecode(max_value, table_name, code_ext, tenant_id) values(?, ?, ?, ?)";
			DaoParam uparam = _dao.createParam(usql);
			uparam.setTenantRoute(tenantId);
			uparam.setUseTransaction(false);
			uparam.addIntValue("1");
			uparam.addStringValue(tableName);
			uparam.addStringValue(extValue);
			uparam.addStringValue(tenantId);
			if (!_dao.update(uparam)) {
				_log.showWarn("get next code no update error!! tablename={0} extvalue={1}!!",
						new Object[] { tableName, extValue });
			}
		}
		String key = Integer.toString(++dbmax);
		_log.showDebug("--------------mmm-------------》key：" + key);
		if (serialCode.length() < 2) {
			return key;
		}
		if (key.length() > serialCode.length()) {
			_log.showWarn("codeno too length!! table={0} serial={1} key={2}!!",
					new Object[] { tableName, serialCode, key });
			return key;
		}
		String code = serialCode + key;
		return code.substring(key.length(), code.length());
	}

	private synchronized String createSerialNo2(String tableName, String extValue, String serialCode, String tenantId) {
		KeyInfo keyInfo;
		if (extValue.length() == 0) {
			extValue = "null";
		}

		tableName = tableName.toLowerCase();
		String keyn = tableName + ";" + extValue;
		if (!"jxstar".equals(tenantId)) {
			keyn = keyn + ";" + tenantId;
		}
		_log.showDebug(_keyList.containsKey(keyn) + "-------sss--->keyn:" + keyn);
		_log.showDebug("-------sss--->" + _keyList.size());
		if (_keyList.containsKey(keyn)) {
			keyInfo = _keyList.get(keyn);
		} else {

			if (_keyList.size() > 1000) {
				_keyList.clear();
			}

			keyInfo = new KeyInfo(10, tableName, extValue, tenantId);
			_keyList.put(keyn, keyInfo);
		}

		int serial = keyInfo.getNextKey();
		String key = Integer.toString(serial);
		_log.showDebug("-------sss--->" + _keyList.size());
		if (serialCode.length() < 2) {
			return key;
		}

		if (key.length() > serialCode.length()) {
			_log.showWarn("codeno too length!! table={0} serial={1} key={2}!!",
					new Object[] { tableName, serialCode, key });
			return key;
		}

		String code = serialCode + key;
		return code.substring(key.length(), code.length());
	}

	public class KeyInfo {
		private int keyMax;

		private int keyMin;

		private int nextKey;

		private int poolSize;

		private String keyName;
		private String keyExtend;
		private String tenantId;

		public KeyInfo(int poolSize, String keyName, String keyExtend, String tenantId) {
			this.poolSize = poolSize;
			this.keyName = keyName;
			this.keyExtend = keyExtend;
			this.tenantId = tenantId;

			retrieveFromDB();
		}

		public void setNextKey(int nextKey) {
			this.nextKey = nextKey;
		}

		public int getMaxKey() {
			return this.keyMax;
		}

		public int getNextKeyNull() {
			return this.nextKey;
		}

		public int getNextKey() {
			if (this.nextKey > this.keyMax) {
				retrieveFromDB();
			}

			return this.nextKey++;
		}

		private synchronized void retrieveFromDB() {
			int dbmax = 0;
			String ssql = "select max_value from sys_tablecode where tenant_id = ? and table_name = ? and code_ext = ?";
			DaoParam sparam = CodeCreator._dao.createParam(ssql);
			sparam.setTenantRoute(this.tenantId);

			sparam.addStringValue(this.tenantId);
			sparam.addStringValue(this.keyName);
			sparam.addStringValue(this.keyExtend);
			Map<String, String> mpMax = CodeCreator._dao.queryMap(sparam);

			if (!mpMax.isEmpty()) {
				dbmax = Integer.parseInt(mpMax.get("max_value"));

				String usql = "update sys_tablecode set max_value = max_value + ? where tenant_id = ? and table_name = ? and code_ext = ?";
				DaoParam uparam = CodeCreator._dao.createParam(usql);
				uparam.setTenantRoute(this.tenantId);
				uparam.setUseTransaction(false);

				uparam.addIntValue(Integer.toString(this.poolSize));
				uparam.addStringValue(this.tenantId);
				uparam.addStringValue(this.keyName);
				uparam.addStringValue(this.keyExtend);
				if (!CodeCreator._dao.update(uparam)) {
					CodeCreator._log.showWarn("get next code no update error!! tablename={0} extvalue={1}!!",
							new Object[] { this.keyName, this.keyExtend });
				}
			} else {

				String usql = "insert into sys_tablecode(max_value, table_name, code_ext, tenant_id) values(?, ?, ?, ?)";
				DaoParam uparam = CodeCreator._dao.createParam(usql);
				uparam.setTenantRoute(this.tenantId);
				uparam.setUseTransaction(false);

				uparam.addIntValue(Integer.toString(this.poolSize));
				uparam.addStringValue(this.keyName);
				uparam.addStringValue(this.keyExtend);
				uparam.addStringValue(this.tenantId);
				if (!CodeCreator._dao.update(uparam)) {
					CodeCreator._log.showWarn("get next code no update error!! tablename={0} extvalue={1}!!",
							new Object[] { this.keyName, this.keyExtend });
				}
			}

			this.keyMax = dbmax + this.poolSize;
			this.keyMin = dbmax + 1;
			this.nextKey = this.keyMin;
		}
	}
}
