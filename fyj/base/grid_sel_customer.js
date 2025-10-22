Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'状态', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_customer__fyj_auditing',type:'string'}},
	{col:{header:'客户编码', width:150, sortable:true}, field:{name:'fyj_base_customer__fyj_customer_code',type:'string'}},
	{col:{header:'客户名称', width:148, sortable:true}, field:{name:'fyj_base_customer__fyj_customer_name',type:'string'}},
	{col:{header:'客户简称', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_customer__fyj_customer_jname',type:'string'}},
	{col:{header:'收款条件', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_customer__fyj_pay_terms',type:'string'}},
	{col:{header:'客户等级', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_customer__fyj_customer_level',type:'string'}},
	{col:{header:'法人代表', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_customer__fyj_legal_representative',type:'string'}},
	{col:{header:'开户银行', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_customer__fyj_depositary_bank',type:'string'}},
	{col:{header:'银行账号', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_customer__fyj_bank_account',type:'string'}},
	{col:{header:'社会信用代码', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_customer__fyj_social_credit_code',type:'string'}},
	{col:{header:'业务员', width:143, sortable:true}, field:{name:'fyj_base_customer__fyj_sales_user',type:'string'}},
	{col:{header:'备注', width:148, sortable:true}, field:{name:'fyj_base_customer__fyj_memo',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_customer__fyj_edit_user',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_base_customer__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_customer__fyj_edit_dept',type:'string'}},
	{col:{header:'系统生成编码', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_base_customer__system_create_code',type:'int'}},
	{col:{header:'修改人', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_customer__fyj_modify_user',type:'string'}},
	{col:{header:'修改时间', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_base_customer__fyj_modify_date',type:'date'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_customer__fyj_edit_deptid',type:'string'}},
	{col:{header:'修改人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_customer__fyj_modify_userid',type:'string'}},
	{col:{header:'业务员id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_customer__fyj_sales_userid',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_customer__fyj_customer_id',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_customer__fyj_edit_userid',type:'string'}},
	{col:{header:'序号', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_base_customer__fyj_seq_no',type:'int'}},
	{col:{header:'未核销金额', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_base_customer__fyj_not_money',type:'float'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'sel_customer'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}