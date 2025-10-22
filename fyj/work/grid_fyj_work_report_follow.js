Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datayesno = Jxstar.findComboData('yesno');

	var cols = [
	{col:{header:'报工时间', width:143, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d H:i:s');
		}}, field:{name:'fyj_process_log__fyj_log_date',type:'date'}},
	{col:{header:'报工单号', width:141, sortable:true}, field:{name:'fyj_process_log__fyj_report_code',type:'string'}},
	{col:{header:'报工人', width:100, sortable:true}, field:{name:'fyj_process_log__fyj_sales_user',type:'string'}},
	{col:{header:'工序编码', width:100, sortable:true}, field:{name:'fyj_process_log__fyj_process_code',type:'string'}},
	{col:{header:'工序名称', width:100, sortable:true}, field:{name:'fyj_process_log__fyj_process_name',type:'string'}},
	{col:{header:'报工数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_log__fyj_report_num',type:'float'}},
	{col:{header:'良品数', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_log__fyj_pass_num',type:'float'}},
	{col:{header:'是否计件', width:100, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datayesno
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datayesno[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datayesno.length; i++) {
				if (Datayesno[i][0] == value)
					return Datayesno[i][1];
			}
		}}, field:{name:'fyj_process_log__fyj_is_wage',type:'string'}},
	{col:{header:'计件工价', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_log__fyj_wage_price',type:'float'}},
	{col:{header:'计件金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_log__fyj_wage_money',type:'float'}},
	{col:{header:'工序id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_log__fyj_process_id',type:'string'}},
	{col:{header:'报工单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_log__fyj_report_id',type:'string'}},
	{col:{header:'生产工单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_log__fyj_work_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_log__fyj_log_id',type:'string'}},
	{col:{header:'报工人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_log__fyj_sales_userid',type:'string'}},
	{col:{header:'计划单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_log__fyj_plan_id',type:'string'}},
	{col:{header:'生产单号', width:100, sortable:true, hidden:true}, field:{name:'fyj_process_log__fyj_work_code',type:'string'}},
	{col:{header:'订单号', width:100, sortable:true, hidden:true}, field:{name:'fyj_process_log__fyj_order_code',type:'string'}},
	{col:{header:'客户名称', width:100, sortable:true, hidden:true}, field:{name:'fyj_process_log__fyj_customer_name',type:'string'}},
	{col:{header:'客户编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_process_log__fyj_customer_code',type:'string'}},
	{col:{header:'预计交货日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_process_log__fyj_delivery_date',type:'date'}},
	{col:{header:'客户订单号', width:100, sortable:true, hidden:true}, field:{name:'fyj_process_log__fyj_customer_order',type:'string'}},
	{col:{header:'货品编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_process_log__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:100, sortable:true, hidden:true}, field:{name:'fyj_process_log__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:100, sortable:true, hidden:true}, field:{name:'fyj_process_log__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true, hidden:true}, field:{name:'fyj_process_log__fyj_product_type',type:'string'}},
	{col:{header:'订单数量', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_log__fyj_order_num',type:'float'}},
	{col:{header:'单位', width:100, sortable:true, hidden:true}, field:{name:'fyj_process_log__fyj_unit',type:'string'}},
	{col:{header:'生产数量', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_log__fyj_work_num',type:'float'}},
	{col:{header:'客户id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_log__fyj_customer_id',type:'string'}},
	{col:{header:'工序质检id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_log__fyj_quality_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_log__fyj_product_id',type:'string'}},
	{col:{header:'订单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_log__fyj_order_id',type:'string'}},
	{col:{header:'订单明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_log__fyj_order_det_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_work_report_follow'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}