config.eventcfg = {
	shownav: function(){
		var records = this.grid.getSelectionModel().getSelections();
		if (!JxUtil.selectone(records)) return;
		
		var apply_id = records[0].get('oa_apply__apply_id');
        
        //数据格式为： 格式为：{name1:'', name2:''}
        var queryValue = {apply_id:apply_id};
		
		JxWfGraph.showGraphFun('jxstar-475-201', queryValue, true, '导航图');
	}
	
}