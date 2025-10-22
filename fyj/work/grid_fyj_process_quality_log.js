Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_log_type = Jxstar.findComboData('fyj_log_type');
	var Datafyj_quality_result = Jxstar.findComboData('fyj_quality_result');
	var Datafyj_sentence_result = Jxstar.findComboData('fyj_sentence_result');

	var cols = [
	{col:{header:'履历类型', width:86, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_log_type
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_log_type[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_log_type.length; i++) {
				if (Datafyj_log_type[i][0] == value)
					return Datafyj_log_type[i][1];
			}
		}}, field:{name:'fyj_quality_log__fyj_log_type',type:'string'}},
	{col:{header:'检验日期', width:156, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d H:i:s');
		}}, field:{name:'fyj_quality_log__fyj_log_date',type:'date'}},
	{col:{header:'检验单号', width:137, sortable:true}, field:{name:'fyj_quality_log__fyj_quality_code',type:'string'}},
	{col:{header:'工序名称', width:100, sortable:true}, field:{name:'fyj_quality_log__fyj_process_name',type:'string'}},
	{col:{header:'检验人', width:100, sortable:true}, field:{name:'fyj_quality_log__fyj_sales_user',type:'string'}},
	{col:{header:'报检数量', width:97, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_quality_log__fyj_report_num',type:'float'}},
	{col:{header:'质检数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_quality_log__fyj_quality_num',type:'float'}},
	{col:{header:'检验结果', width:100, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_quality_result
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_quality_result[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_quality_result.length; i++) {
				if (Datafyj_quality_result[i][0] == value)
					return Datafyj_quality_result[i][1];
			}
		}}, field:{name:'fyj_quality_log__fyj_quality_result',type:'string'}},
	{col:{header:'判定结果', width:100, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_sentence_result
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_sentence_result[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_sentence_result.length; i++) {
				if (Datafyj_sentence_result[i][0] == value)
					return Datafyj_sentence_result[i][1];
			}
		}}, field:{name:'fyj_quality_log__fyj_sentence_result',type:'string'}},
	{col:{header:'合格数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_quality_log__fyj_pass_num',type:'float'}},
	{col:{header:'不良数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_quality_log__fyj_rejects_num',type:'float'}},
	{col:{header:'良品率(%)', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_quality_log__fyj_pass_rate',type:'float'}},
	{col:{header:'不良率(%)', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_quality_log__fyj_rejects_rate',type:'float'}},
	{col:{header:'接收数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_quality_log__fyj_receive_num',type:'float'}},
	{col:{header:'返工数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_quality_log__fyj_rework_num',type:'float'}},
	{col:{header:'备注', width:164, sortable:true}, field:{name:'fyj_quality_log__fyj_memo',type:'string'}},
	{col:{header:'生产工单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_quality_log__fyj_work_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_quality_log__fyj_log_id',type:'string'}},
	{col:{header:'报工人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_quality_log__fyj_report_userid',type:'string'}},
	{col:{header:'报工单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_quality_log__fyj_report_id',type:'string'}},
	{col:{header:'检验单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_quality_log__fyj_quality_id',type:'string'}},
	{col:{header:'工序id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_quality_log__fyj_process_id',type:'string'}},
	{col:{header:'检验人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_quality_log__fyj_sales_userid',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '0',
		funid: 'fyj_process_quality_log'
	};
	
	
	var storeNumrenderTask = function(val, metaData, record) {
     var fyj_quality_id = record.get('fyj_quality_log__fyj_quality_id');
     var fyj_log_type = record.get('fyj_quality_log__fyj_log_type');
     var type = '';
     if(fyj_log_type == '1'){
         type = '1';
     }else if(fyj_log_type == '2'){
         type = '2';
     }else if(fyj_log_type == '3'){
         type = '3';
     }else if(fyj_log_type == '4'){
         type = '5';
     }
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showReport( \''+type+'\',\''+fyj_quality_id+'\')">'+ val +'</a>';
     return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_quality_log__fyj_quality_code') {
	   cols[i].col.renderer = storeNumrenderTask;
	}
}
		
	return new Jxstar.GridNode(config);
}