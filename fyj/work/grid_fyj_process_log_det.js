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
	{col:{header:'良品数', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_process_log__fyj_pass_num',type:'float'}},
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
	{col:{header:'计划单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_process_log__fyj_plan_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '0',
		funid: 'fyj_process_log_det'
	};
	
	
	var storeNumrenderTask = function(val, metaData, record) {
     var fyj_report_id = record.get('fyj_process_log__fyj_report_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showReport( \'11\',\''+fyj_report_id+'\')">'+ val +'</a>';
     return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_process_log__fyj_report_code') {
	   cols[i].col.renderer = storeNumrenderTask;
	}
}
		
	return new Jxstar.GridNode(config);
}