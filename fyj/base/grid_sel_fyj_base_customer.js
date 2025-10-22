Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'客户编码', width:148, sortable:true}, field:{name:'v_base_customer_address__fyj_customer_code',type:'string'}},
	{col:{header:'客户名称', width:181, sortable:true}, field:{name:'v_base_customer_address__fyj_customer_name',type:'string'}},
	{col:{header:'客户简称', width:100, sortable:true}, field:{name:'v_base_customer_address__fyj_customer_jname',type:'string'}},
	{col:{header:'送货地址', width:250, sortable:true}, field:{name:'v_base_customer_address__fyj_address',type:'string'}},
	{col:{header:'业务员', width:100, sortable:true}, field:{name:'v_base_customer_address__fyj_sales_user',type:'string'}},
	{col:{header:'备注', width:169, sortable:true}, field:{name:'v_base_customer_address__fyj_memo',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true, hidden:true}, field:{name:'v_base_customer_address__fyj_edit_user',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'v_base_customer_address__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:100, sortable:true, hidden:true}, field:{name:'v_base_customer_address__fyj_edit_dept',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_base_customer_address__fyj_edit_userid',type:'string'}},
	{col:{header:'业务员id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_base_customer_address__fyj_sales_userid',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_base_customer_address__fyj_edit_deptid',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_base_customer_address__fyj_customer_id',type:'string'}},
	{col:{header:'开户银行', width:100, sortable:true, hidden:true}, field:{name:'v_base_customer_address__fyj_depositary_bank',type:'string'}},
	{col:{header:'银行账号', width:100, sortable:true, hidden:true}, field:{name:'v_base_customer_address__fyj_bank_account',type:'string'}},
	{col:{header:'开票公司名', width:100, sortable:true, hidden:true}, field:{name:'v_base_customer_address__fyj_invoice_company',type:'string'}},
	{col:{header:'纳税人识别号', width:100, sortable:true, hidden:true}, field:{name:'v_base_customer_address__fyj_taxpayer_code',type:'string'}},
	{col:{header:'开票地址', width:100, sortable:true, hidden:true}, field:{name:'v_base_customer_address__fyj_billing_address',type:'string'}},
	{col:{header:'开票电话', width:100, sortable:true, hidden:true}, field:{name:'v_base_customer_address__fyj_invoice_phone',type:'string'}},
	{col:{header:'电票接收手机', width:100, sortable:true, hidden:true}, field:{name:'v_base_customer_address__fyj_receive_phone',type:'string'}},
	{col:{header:'电票接收邮箱', width:100, sortable:true, hidden:true}, field:{name:'v_base_customer_address__fyj_receive_email',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'sel_fyj_base_customer'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}